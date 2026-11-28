// Shared site details used by metadata, the sitemap, robots.txt and structured data.
// Uses WEBSITE_URL when set, otherwise the production URL that Vercel or Netlify
// provide automatically, so no extra setup is needed on those hosts.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
	process.env.WEBSITE_URL ||
	(vercelUrl && `https://${vercelUrl}`) ||
	process.env.URL ||
	"http://localhost:3000"
).replace(/\/$/, "");

export const site = {
	name: "Kamasah Dickson",
	title: "Kamasah Dickson | Software Engineer, AI & Full-Stack",
	description:
		"Kamasah Dickson is a software engineer in Ghana building AI products, full-stack web apps and smart contracts. Co-founder of Salescom and EduChain Hackathon winner.",
	jobTitle: "Software Engineer",
	email: "kamasahdickson19@gmail.com",
	twitter: "@Kamas_DEV",
	sameAs: [
		"https://github.com/Bruh-Codes",
		"https://www.linkedin.com/in/kamasah-dickson-8506a6230/",
		"https://x.com/Kamas_DEV",
	],
	keywords: [
		"Kamasah Dickson",
		"software engineer",
		"AI engineer",
		"full-stack developer",
		"Next.js developer",
		"LangGraph",
		"AI agents",
		"smart contract developer",
		"Solidity",
		"Salescom",
		"Ghana software engineer",
	],
};
