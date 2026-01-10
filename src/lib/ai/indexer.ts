import { Pinecone } from '@pinecone-database/pinecone';
import { glob } from 'glob';
import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import { nanoid } from 'nanoid';
import dotenv from 'dotenv';

// Configura o dotenv para carregar explicitamente o ficheiro .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });


const CHUNK_SIZE = 1500; // Tamanho dos pedaços de texto
const CHUNK_OVERLAP = 150; // Sobreposição entre os pedaços para manter o contexto

/**
 * Função para inicializar o cliente do Pinecone
 */
async function getPineconeClient() {
  const apiKey = process.env.PINECONE_API_KEY;
  if (!apiKey) {
    throw new Error('Chave de API do Pinecone não encontrada nas variáveis de ambiente.');
  }
  return new Pinecone({ apiKey });
}

/**
 * Função para carregar um ficheiro PDF e extrair o seu texto
 * @param filePath - O caminho para o ficheiro PDF
 * @returns O texto extraído do PDF
 */
async function getPdfText(filePath: string): Promise<string> {
  console.log(`A extrair texto de: ${filePath}`);
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    console.error(`Erro ao ler o PDF ${filePath}:`, error);
    return '';
  }
}

/**
 * Função para dividir um texto longo em pedaços menores (chunks)
 * @param text - O texto a ser dividido
 * @returns Um array de pedaços de texto
 */
function chunkText(text: string): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += CHUNK_SIZE - CHUNK_OVERLAP) {
    chunks.push(text.substring(i, i + CHUNK_SIZE));
  }
  return chunks;
}

/**
 * Função para gerar um embedding para um pedaço de texto usando a API do Gemini
 * @param textChunk - O pedaço de texto para o qual gerar o embedding
 * @returns O vetor de embedding
 */
async function getEmbedding(textChunk: string): Promise<number[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const embeddingApiUrl = `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`;

  const response = await fetch(embeddingApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: "models/text-embedding-004",
      content: { parts: [{ text: textChunk }] }
    })
  });

  if (!response.ok) {
    throw new Error(`Falha ao gerar embedding. Status: ${response.status}`);
  }

  const result = await response.json();
  return result.embedding.values;
}

/**
 * Função principal que orquestra todo o processo de indexação
 */
async function main() {
  console.log('A iniciar processo de indexação...');

  // 1. Inicializar o cliente do Pinecone e conectar-se ao índice
  const pinecone = await getPineconeClient();
  const indexName = 'apt-docs';
  const index = pinecone.Index(indexName);

  console.log(`Conectado ao índice: ${indexName}`);

  // 2. Limpar o índice ANTES de começar, mas apenas se não estiver vazio
  console.log('A verificar o estado do índice...');
  const stats = await index.describeIndexStats();
  const vectorCount = stats.totalRecordCount || 0;

  if (vectorCount > 0) {
    console.log(`Índice contém ${vectorCount} vetores. A limpar...`);
    await index.deleteAll();
    console.log('Índice limpo com sucesso.');
  } else {
    console.log('Índice já está vazio. A saltar a limpeza.');
  }


  // 3. Carregar e processar todos os ficheiros .mdx
  const mdxFiles = await glob('src/app/docs/content/**/*.mdx');
  for (const file of mdxFiles) {
    console.log(`A processar ficheiro mdx: ${file}`);
    const content = await fs.readFile(file, 'utf-8');
    const chunks = chunkText(content);
    
    for (const chunk of chunks) {
      const embedding = await getEmbedding(chunk);
      
      await index.upsert([{
        id: nanoid(),
        values: embedding,
        metadata: { source: file, text: chunk.substring(0, 400) }
      }]);
    }
  }

  // 4. Carregar e processar o ficheiro PDF
  const pdfPath = path.join(process.cwd(), 'src/lib/ai/sources/eccox-apt-v2-utilization-guide.pdf'); 
  const pdfText = await getPdfText(pdfPath);
  if (pdfText) {
    const pdfChunks = chunkText(pdfText);
    for (const chunk of pdfChunks) {
      const embedding = await getEmbedding(chunk);
      await index.upsert([{
        id: nanoid(),
        values: embedding,
        metadata: { source: 'Eccox APT v2 - Guia de Utilização', text: chunk.substring(0, 400) }
      }]);
    }
  }

  console.log('🎉 Indexação concluída com sucesso!');
  const finalStats = await index.describeIndexStats();
  console.log('Estatísticas finais do índice:', finalStats);
}

// Executa a função principal
main().catch(error => {
  console.error("Ocorreu um erro durante a indexação:", error);
  process.exit(1);
});
