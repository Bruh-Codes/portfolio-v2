import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import userImage from "@/public/userImage.jpg";
import userImage2 from "./icon.jpeg";

import { ThemeProvider } from "./components/theme-Provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	title: "Kamasah Dickson - Portfolio",
	description:
		"Get in touch! Visit my portfolio to explore my work and connect",
	metadataBase: new URL(process.env.WEBSITE_URL as string),
	openGraph: {
		type: "website",
		title: "Kamasah Dickson - Portfolio",
		description:
			"Get in touch! Visit my portfolio to connect and explore my work",
		siteName: "Kamasah Dickson - Portfolio",
		images: [userImage as unknown as string],
		emails: ["kamasahdickson19@gmail.com"],
		countryName: "Ghana",
		phoneNumbers: "+233594571065",
	},
	twitter: {
		card: "summary",
		title: "Kamasah Dickson - Portfolio",
		description:
			"Get in touch! Visit my portfolio to connect and explore my work",

		images: [userImage as unknown as string, userImage2 as unknown as string],
		creator: "@Kamas_DEV",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={inter.className}>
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
