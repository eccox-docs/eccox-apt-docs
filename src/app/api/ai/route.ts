import { NextResponse } from 'next/server';
import { Pinecone } from '@pinecone-database/pinecone';
import dotenv from 'dotenv';
import path from 'path';
import { navigationConfig } from '@/components/sidebar/navigation-config';
import type { NavigationCategory, NavigationItem, NavigationSection } from '@/components/sidebar/types';

// Carrega as variáveis de ambiente do .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

/**
 * Helper function to convert the navigation structure into a plain text sitemap
 * that the AI can understand.
 */
function formatMenuForAI(categories: NavigationCategory[]): string {
  let sitemap = 'Árvore do Menu do Site:\n\n';

  function processItem(item: NavigationItem | NavigationSection, prefix: string, parentPath: string[]) {
    const currentPath = [...parentPath, item.title];
    if (item.href && item.href !== '#') {
      // Formato mais explícito para a IA: Caminho e href separados
      sitemap += `${prefix}- path: ${currentPath.join(' > ')} | href: ${item.href}\n`;
    }
    if (item.children) {
      item.children.forEach(child => processItem(child, prefix + '  ', currentPath));
    }
  }

  categories.forEach(category => {
    if (category.href && category.href !== '/') {
        sitemap += `- Categoria: ${category.title} | href: ${category.href}\n`;
    } else {
        sitemap += `- Categoria: ${category.title}\n`;
    }
    category.sections.forEach(section => {
      processItem(section, '  ', [category.title]);
    });
    sitemap += '\n';
  });

  return sitemap;
}

/**
 * Função para inicializar o cliente do Pinecone de forma segura.
 */
function getPineconeClient() {
  const apiKey = process.env.PINECONE_API_KEY;
  if (!apiKey) {
    throw new Error('Chave de API do Pinecone não encontrada nas variáveis de ambiente.');
  }
  return new Pinecone({ apiKey });
}

/**
 * Função para gerar um embedding para um texto usando a API do Gemini.
 * @param text - O texto para o qual gerar o embedding.
 * @returns O vetor de embedding.
 */
async function getEmbedding(text: string): Promise<number[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const embeddingApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`;
  
  const response = await fetch(embeddingApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: "models/text-embedding-004",
      content: { parts: [{ text }] }
    })
  });

  if (!response.ok) {
    throw new Error(`Falha ao gerar embedding. Status: ${response.status}`);
  }

  const result = await response.json();
  return result.embedding.values;
}

/**
 * A nossa Route Handler para o endpoint POST /api/ai
 */
export async function POST(request: Request) {
  try {
    // 1. Receber a pergunta do frontend
    const { query } = await request.json();
    if (!query) {
      return NextResponse.json({ error: 'A pergunta é obrigatória.' }, { status: 400 });
    }

    // 2. Conectar ao Pinecone e gerar o embedding para a pergunta
    const pinecone = getPineconeClient();
    const index = pinecone.Index('apt-docs');
    const queryEmbedding = await getEmbedding(query);

    // 3. Consultar o Pinecone para encontrar o contexto relevante
    const queryResult = await index.query({
      topK: 5,
      vector: queryEmbedding,
      includeMetadata: true,
    });

    // 4. Construir o contexto a partir dos resultados
    const context = queryResult.matches
      .map(match => (match.metadata as { text: string }).text)
      .join('\n---\n');

    // 5. Gerar a árvore do menu e obter a URL base do site
    const sitemap = formatMenuForAI(navigationConfig.categories);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://eccox-docs.github.io/eccox-apt-docs';

    // 6. Construir o prompt final para a IA com instruções mais claras
    const prompt = `
      Você é a "IA-APT", uma assistente especialista no sistema Eccox APT.
      Sua única fonte de verdade é o "Contexto da Documentação" e a "Árvore do Menu do Site" fornecidos.
      
      **Contexto da Documentação:**
      ---
      ${context}
      ---
      
      **Árvore do Menu do Site:**
      ---
      ${sitemap}
      ---
      
      **Instruções OBRIGATÓRIAS para a Resposta:**
      1. Responda à pergunta do usuário de forma clara e objetiva com base no "Contexto da Documentação".
      2. Após a resposta, se for relevante, adicione uma seção "**Para saber mais:**".
      3. Nesta seção, você DEVE criar um link em formato Markdown: \`[Texto do Link](URL Completa)\`.
      4. O "Texto do Link" (dentro de \`[]\`) deve ser o 'path' completo que encontrou na árvore do menu (ex: "Guia: Guias Práticos > ...").
      5. A "URL Completa" (dentro de \`()\`) DEVE ser a combinação da URL base ("${siteUrl}") com o 'href' da página.
      
      **EXEMPLO DE FORMATO DE SAÍDA OBRIGATÓRIO:**
      Para criar um container, você precisa ir à secção de Test Container e clicar em Create.
      
      **Para saber mais:**
      - [Guia: Guias Práticos > Gerenciamento de Containers > Criar um Novo Container](${siteUrl}/docs/guides/02-container-management/01-create-container)

      6. Se a resposta não estiver no contexto, responda apenas: "Com base na documentação disponível, não encontrei uma resposta para isso.".

      **Pergunta do usuário:** "${query}"
    `;

    // 7. Chamar a IA da Gemini com o contexto para gerar a resposta final
    const chatApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
    const payload = { contents: chatHistory };

    const geminiResponse = await fetch(chatApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!geminiResponse.ok) {
      throw new Error('Falha na comunicação com o modelo de chat da IA.');
    }

    const geminiResult = await geminiResponse.json();
    const aiResponse = geminiResult.candidates?.[0]?.content?.parts?.[0]?.text || "Não foi possível gerar uma resposta.";

    // 8. Retornar a resposta final para o frontend
    return NextResponse.json({ response: aiResponse });

  } catch (error) {
    console.error("Erro na API /api/ai:", error);
    const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
