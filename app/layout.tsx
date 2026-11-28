import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "./components/theme-Provider";
import { site, siteUrl } from "./site";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: site.title,
		template: `%s | ${site.name}`,
	},
	description: site.description,
	keywords: site.keywords,
	authors: [{ name: site.name, url: siteUrl }],
	creator: site.name,
	alternates: { canonical: "/" },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "profile",
		url: "/",
		title: site.title,
		description: site.description,
		siteName: site.name,
		locale: "en_US",
		firstName: "Kamasah",
		lastName: "Dickson",
		emails: [site.email],
		countryName: "Ghana",
	},
	twitter: {
		card: "summary_large_image",
		title: site.title,
		description: site.description,
		creator: site.twitter,
	},
};

export const viewport: Viewport = {
	themeColor: "#000319",
	colorScheme: "dark",
};

// Structured data so search engines understand who this site is about.
const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: site.name,
	url: siteUrl,
	email: `mailto:${site.email}`,
	jobTitle: site.jobTitle,
	description: site.description,
	address: { "@type": "PostalAddress", addressCountry: "GH" },
	worksFor: [
		{ "@type": "Organization", name: "Salescom", url: "https://salescom.app" },
		{
			"@type": "Organization",
			name: "Entechprice AI",
			url: "https://entechprice.ai",
		},
	],
	knowsAbout: [
		"Artificial intelligence",
		"AI agents",
		"LangGraph",
		"Full-stack development",
		"Next.js",
		"Python",
		"Smart contracts",
		"Solidity",
	],
	award: "EduChain Hackathon Winner",
	sameAs: site.sameAs,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={inter.className}>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
				/>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem
					disableTransitionOnChange
				>
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}
