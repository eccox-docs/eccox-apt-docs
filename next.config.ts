const withMDX = require("@next/mdx")({
	extension: /\.mdx?$/,
	options: {
		remarkPlugins: [],
		rehypePlugins: [],
		providerImportSource: "@mdx-js/react",
	},
});

// Detecta se é build de produção
const isProd = process.env.NODE_ENV === "production";

// basePath vem de NEXT_PUBLIC_BASE_PATH (ex.: /eccox-apt-docs no GitHub Pages; vazio no Docker/local)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],

	...(isProd && {
		output: "export",
		basePath,
		assetPrefix: basePath || undefined,
		trailingSlash: true,
		images: {
			unoptimized: true,
		},
	}),
};

module.exports = withMDX(nextConfig);
