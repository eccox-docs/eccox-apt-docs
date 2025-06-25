import type { NavigationCategory } from "./types";

import {
	Blocks,
	BookMarked,
	BookOpen,
	Box,
	Boxes,
	Code,
	Combine,
	Component,
	Database,
	FileText,
	Flag,
	Footprints,
	GraduationCap,
	Hand,
	HardHat,
	Home,
	Info,
	Laptop,
	ListTodo,
	ListVideo,
	PenTool,
	Puzzle,
	Rocket,
	Server,
	Settings,
	Shield,
	TvMinimalPlay,
	Video,
	Workflow,
} from "lucide-react";

/**
 * Definição da navegação do site.
 * A propriedade 'href' deve corresponder exatamente à estrutura de pastas
 * em 'src/app/docs/content/' para que o roteamento funcione.
 */

const categories: NavigationCategory[] = [
	// Categoria 1: Home - Ponto de partida
	{
		id: 'home',
		title: 'Início',
		href: '/',
		icon: <Home className="h-4 w-4" />,
		sections: [
			{
				title: 'Bem-vindo ao APT',
				href: '/docs/home/welcome',
				icon: (
					<Hand
						className="h-4 w-4"
						style={{ transform: "rotate(-40deg) scaleX(-1)" }}
					/>
				),
			},
			{
				title: 'Novidades',
				href: '/docs/home/new-features',
				icon: <Flag className="h-4 w-4" />,
			},
			{
				title: 'Registro de Alterações',
				href: '/docs/home/changelog',
				icon: <FileText className="h-4 w-4" />,
			},
		],
	},
	// Categoria 2: Guias Práticos - Focado em "Como fazer" (texto)
	{
		id: "guides",
		title: "Guia de Uso",
		href: "/docs/guides/welcome",
		icon: <BookOpen className="h-4 w-4" />,
		sections: [
			// {
			// 	title: "Bem-vindo",
			// 	href: "/docs/guides/welcome",
			// 	icon: (
			// 		<Hand
			// 			className="h-4 w-4"
			// 			style={{ transform: "rotate(-40deg) scaleX(-1)" }}
			// 		/>
			// 	),
			// },
			{
				title: 'Navegação e Acessos',
				href: '/docs/guides/01-navigation-access',
				icon: <Laptop className="h-4 w-4" />,
				children: [
					{
						title: 'Acesso e Login',
						href: '/docs/guides/01-navigation-access/0101-access-login',
					},
					{ title: 'Navegação Web', href: '/docs/guides/01-navigation-access/0102-interface-navigation' },
				],
			},
			{
				title: 'Gerenciando Container',
				href: '/docs/guides/02-managing-containers',
				icon: <Box className="h-4 w-4" />,
				children: [
					{
						title: 'Criar um Novo Container',
						href: '/docs/guides/02-container-management/0201-create-container',
					},
					{
						title: 'Navegar e Editar',
						href: '/docs/guides/02-container-management/0202-browse-edit-containers',
					},
					{
						title: 'Ações no Container',
						href: '/docs/guides/02-container-management/0203-container-actions',
					},
					{
						title: 'Duplicar e Remover',
						href: '/docs/guides/02-container-management/0204-duplicate-remove',
					},
				],
			},
			{
				title: 'Gerenciar Componentes',
				href: '/docs/guides/03-component-management',
				icon: <Blocks className="h-4 w-4" />,
				children: [
					{
						title: 'Adicionar Componentes',
						href: '/docs/guides/03-component-management/0301-add-components',
					},
					{
						title: 'Serviços Buscadores',
						href: '/docs/guides/03-component-management/0302-search-services',
						children: [
							{ title: 'Descoberta de SCM', href: '/docs/guides/03-component-management/0302-search-services/030201-scm-discovery' },
							{ title: 'Biblioteca de Serviços', href: '/docs/guides/03-component-management/0302-search-services/030202-library' },
						],
					},
					{
						title: 'Selecionar e Reprocessar',
						href: '/docs/guides/03-component-management/0303-select-reprocess',
					},
					{
						title: 'Exportar Logs',
						href: '/docs/guides/03-component-management/0304-export-logs',
					},
				],
			},
			{
				title: 'Técnicas Avançadas',
				href: '/docs/guides/04-advanced-techniques',
				icon: <Workflow className="h-4 w-4" />,
				children: [
					{
						title: 'Executar Processamento',
						href: '/docs/guides/04-advanced-techniques/0401-execute-processing',
					},
					{
						title: 'Carga Inicial',
						href: '/docs/guides/04-advanced-techniques/0402-initial-load',
					},
					{
						title: 'Critério de Redução',
						href: '/docs/guides/04-advanced-techniques/0403-reduction-criteria',
					},
					{
						title: 'Snapshots',
						href: '/docs/guides/04-advanced-techniques/0404-snapshots',
					},
					{
						title: 'Data Mover',
						href: '/docs/guides/04-advanced-techniques/0405-data-mover',
					},
					{
						title: 'Alter Table',
						href: '/docs/guides/04-advanced-techniques/0406-alter-table',
					},
				],
			},
			{
				title: 'Configurações',
				href: '/docs/guides/05-settings',
				icon: <Settings className="h-4 w-4" />,
				children: [
					{
						title: 'Regras de Identificação',
						href: '/docs/guides/05-settings/0501-identifier-rules',
					},
					{
						title: 'Aplicações',
						href: '/docs/guides/05-settings/0502-applications',
					},
					{ title: 'Alertas', href: '/docs/guides/05-settings/0503-alerts' },
				],
			},
			{
				title: 'Segurança',
				href: '/docs/guides/06-security',
				icon: <Shield className="h-4 w-4" />,
				children: [
					{
						title: 'Perfis de Acesso',
						href: '/docs/guides/06-security/0601-access-profiles',
					},
					{
						title: 'Gerenciar Usuários',
						href: '/docs/guides/06-security/0602-user-management',
					},
				],
			},
			{
				title: 'Admin e Diagnóstico',
				href: '/docs/guides/07-admin-diagnostics',
				icon: <HardHat className="h-4 w-4" />,
				children: [
					{
						title: 'Dashboard',
						href: '/docs/guides/07-admin-diagnostics/0701-dashboard',
					},
					{
						title: 'Relatórios de Utilização',
						href: '/docs/guides/07-admin-diagnostics/0702-utilization-reports',
					},
					{
						title: 'Identificadores Ativos',
						href: '/docs/guides/07-admin-diagnostics/0703-active-identifiers',
					},
					{
						title: 'CICS e IMS Traces',
						href: '/docs/guides/07-admin-diagnostics/0704-traces-overview',
					},
				],
			},
			{
				title: 'Recursos Específicos',
				href: '/docs/guides/08-specific-features',
				icon: <Component className="h-4 w-4" />,
				children: [
					{
						title: 'Uso com Filas MQ',
						href: '/docs/guides/08-specific-features/0801-mq-queues',
					},
					{
						title: 'Uso com DDF (Edge)',
						href: '/docs/guides/08-specific-features/0802-ddf-edge-connect',
					},
				],
			},

		],
	},
	// Categoria 3: Vídeos
	{
		id: 'videos',
		title: 'Vídeos',
		href: '/docs/videos/guide-video',
		icon: <TvMinimalPlay className="h-4 w-4" />,
		sections: [
			{
				title: 'Primeiros Passos',
				href: '/docs/videos/01-getting-started',
				icon: <GraduationCap className="h-4 w-4" />,
				children: [
					{
						title: 'O que é o APT?',
						href: '/docs/videos/01-getting-started/0101-what-is-apt',
					},
					{
						title: 'Tour Rápido pela Interface',
						href: '/docs/videos/01-getting-started/0102-quick-tour',
					},
					{
						title: 'Seu Primeiro Container em 5 Minutos',
						href: '/docs/videos/01-getting-started/0103-first-container-in-5-minutes',
					},
				],
			},
			{
				title: 'Gerenciando Container',
				href: '/docs/videos/02-feature-tutorials/0201-container-management',
				icon: <Box className="h-4 w-4" />,
				children: [
					{
						title: 'Criando um Plano de Teste',
						href: '/docs/videos/02-feature-tutorials/0201-container-management/020101-creating-test-plan',
					},
					{
						title: 'Duplicando um Container',
						href: '/docs/videos/02-feature-tutorials/0201-container-management/020102-duplicating-container',
					},
					{
						title: 'Limpando com a Lixeira',
						href: '/docs/videos/02-feature-tutorials/0201-container-management/020103-cleaning-with-recycle-bin',
					},
				],
			},
			{
				title: 'Gerenciar Componentes',
				href: '/docs/videos/02-feature-tutorials/0202-component-management',
				icon: <Blocks className="h-4 w-4" />,
				children: [
					{
						title: 'Adicionar Componentes via Biblioteca',
						href: '/docs/videos/02-feature-tutorials/0202-component-management/020201-add-components-via-library',
					},
					{
						title: 'Usando Buscadores de Transação/Programa',
						href: '/docs/videos/02-feature-tutorials/0202-component-management/020202-using-transaction-program-finders',
					},
					{
						title: 'Integração com Descoberta SCM',
						href: '/docs/videos/02-feature-tutorials/0202-component-management/020203-scm-discovery-integration',
					},
					{
						title: 'Lidando com Divergências de Origem',
						href: '/docs/videos/02-feature-tutorials/0202-component-management/020204-handling-origin-divergences',
					},
				],
			},
			{
				title: 'Técnicas Avançadas',
				href: '/docs/videos/02-feature-tutorials/0203-advanced-techniques',
				icon: <Workflow className="h-4 w-4" />,
				children: [
					{
						title: 'Usando Snapshots',
						href: '/docs/videos/02-feature-tutorials/0203-advanced-techniques/020301-using-snapshots',
					},
					{
						title: 'Aplicando Critérios de Redução',
						href: '/docs/videos/02-feature-tutorials/0203-advanced-techniques/020302-applying-reduction-criteria',
					},
					{
						title: 'Uso Seguro do Alter Table',
						href: '/docs/videos/02-feature-tutorials/0203-advanced-techniques/020303-secure-alter-table-usage',
					},
					{
						title: 'Rastreamento CICS/IMS',
						href: '/docs/videos/02-feature-tutorials/0203-advanced-techniques/020304-cics-ims-tracing',
					},
				],
			},
			{
				title: 'Estudos de Caso',
				href: '/docs/videos/03-case-studies',
				icon: <FileText className="h-4 w-4" />,
				children: [
					{
						title: 'Resolvendo Desafios de Testes Integrados',
						href: '/docs/videos/03-case-studies/0301-solving-integrated-testing-challenges',
					},
					{
						title: 'Depoimento de Cliente',
						href: '/docs/videos/03-case-studies/0302-customer-testimonial',
					},
					{
						title: 'Integrando APT com DevOps CI/CD',
						href: '/docs/videos/03-case-studies/0303-integrating-apt-with-devops-ci-cd',
					},
				],
			},
			{
				title: 'Arquitetura e Conceitos',
				href: '/docs/videos/04-deep-dives',
				icon: <Puzzle className="h-4 w-4" />,
				children: [
					{
						title: 'Arquitetura do APT Clone',
						href: '/docs/videos/04-deep-dives/0401-apt-clone-architecture',
					},
					{
						title: 'Entendendo Identificadores Únicos',
						href: '/docs/videos/04-deep-dives/0402-understanding-unique-identifiers',
					},
					{
						title: 'Perfis de Segurança e Permissões',
						href: '/docs/videos/04-deep-dives/0403-security-profiles-and-permissions',
					},
				],
			},
			{
				title: 'Institucional',
				href: '/docs/videos/05-institutional',
				icon: <Info className="h-4 w-4" />,
				children: [
					{
						title: 'Entrevista com o CEO',
						href: '/docs/videos/05-institutional/0501-ceo-interview',
					},
					{
						title: 'Webinar de Lançamento da Nova Versão',
						href: '/docs/videos/05-institutional/0502-webinar-new-version-release',
					},
					{
						title: 'Eccox em Eventos',
						href: '/docs/videos/05-institutional/0503-eccox-at-events',
					},
				],
			},
		],
	},

	// Categoria 4: Conceitos
];

export const navigationConfig = {
	categories,
};
