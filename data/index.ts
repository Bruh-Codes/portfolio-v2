import tailwind from "@/public/tailwind.svg";
import ts from "@/public/ts.svg";
import next from "@/public/next.svg";
import react from "@/public/react.svg";
import firebase from "@/public/firebase.svg";
import redux from "@/public/redux.svg";
import sass from "@/public/sass.svg";
import vite from "@/public/vite.svg";
import solidity from "@/public/solidity.svg";
import hardhat from "@/public/Hardhat.svg";
import binance from "@/public/binance.svg";
import nextAuth from "@/public/next-auth.svg";
import exp1 from "@/public/exp1.svg";
import exp2 from "@/public/exp2.svg";
import exp3 from "@/public/exp3.svg";
import exp4 from "@/public/exp4.svg";
import { ClassValue } from "clsx";
import chatApp from "@/public/chatApp.svg";
import rollingboard from "@/public/rollingboard.svg";
import smartContract from "@/public/Smart-contract-profi-lock-tokens.svg";
import satSatAi from "@/public/satsat-ai.svg";
import podcastApp from "@/public/podcast.svg";
import IphPoneClone from "@/public/iphone-clone.svg";

export interface gridProps {
	className: ClassValue;
	id: number;
	title: string;
	desc?: string;
	backgroundImg?: boolean;
	spareText?: string;
}

export const gridItems: gridProps[] = [
	{
		title: "I Build Together Partnering with Clients for Success",
		className: "md:col-span-2 row-start-1",
		id: 1,
		backgroundImg: true,
	},
	{
		title: "Focused on Usability and Design",
		className: "md:row-start-2",
		id: 2,
		spareText: "Do you want to start a project together?",
		backgroundImg: false,
	},
	{
		title: "Available Worldwide. Bridging the Communication Gap",
		className: "md:row-start-2 lg:row-start-1",
		id: 3,
		backgroundImg: false,
		spareText: "Tech enthusiast with a passion for development.",
	},

	{
		title: "The inside scope",
		className: "md:col-span-2",
		id: 4,
		backgroundImg: false,
		spareText: "Currently Building an AI-powered Startup",
	},
];

export const projects = [
	{
		id: 1,
		title: "Let’s Chat - An online Chat App",
		des: "A chat application that fosters meaningful connections between friends.",
		img: chatApp,
		iconLists: [redux, tailwind, ts, firebase, vite],
		href: "https://github.com/Kamasah-Dickson/Let-s-chat",
		liveUrl: "https://let-s-chat-gamma.vercel.app",
	},
	{
		id: 2,
		title: "Rollingboard -  Project Management ",
		des: "A project management app that allows you and your team to be empowered to achieve more.",
		img: rollingboard,
		iconLists: [next, tailwind, ts, firebase, sass],
		liveUrl: "https://next-crud-rust.vercel.app/",
		href: "https://github.com/Kamasah-Dickson/Rollingboard",
	},
	{
		id: 3,
		title: "Apple Clone - The 2023 Iphone 14 Pro clone ",
		des: "I specialize in creating stunning, responsive websites that perfectly match your vision. ",
		img: IphPoneClone,
		iconLists: [react, vite, ts],
		liveUrl: "https://cerulean-fenglisu-2a2e33.netlify.app/",
		href: "https://github.com/Kamasah-Dickson/Apple-clone",
	},
	{
		id: 4,
		title: "ProfiLock - Crypto Coin Staking App",
		des: "A safe and reliable way to increase your crypto holdings. Connect your wallet and start earning.",
		img: smartContract,
		iconLists: [react, solidity, hardhat, binance],
		liveUrl: "https://risein-solidity-bookcamp-dapp.vercel.app/",
		href: "https://github.com/Kamasah-Dickson/Risein-Solidity-bookcamp-Dapp",
	},
	{
		id: 5,
		title: "SatSat-Ai - Query Your Financial Data With Ai",
		des: "A Software-as-a-Service app with AI features which scans your statements and provide insights about spending and more.",
		img: satSatAi,
		iconLists: [nextAuth, next, tailwind, sass, ts],
		liveUrl: "https://satsat-ai.vercel.app/",
		href: "https://github.com/SATSAT-Ai/SATSAT-Ai",
	},
	{
		id: 6,
		title: "PodCast - Listen to your favorite podcasts",
		des: "A web application showing my favorite podcasts and allow the search of other podcasts.",
		img: podcastApp,
		iconLists: [next, react, sass, ts],
		liveUrl: "https://main--splendid-lebkuchen-683006.netlify.app/",
		href: "https://github.com/Kamasah-Dickson/podcasting-app",
	},
];

export const workExperience = [
	{
		id: 1,
		title: "Frontend Engineer",
		desc: "Developed a modern web-based Ai platform using Next js, enhancing performance, accessibility and SEO.",
		className: "md:col-span-2",
		thumbnail: exp1,
	},
	{
		id: 2,
		title: "Mobile App Dev",
		desc: "Designed and developed mobile applications for both iOS & Android platforms using React Native.",
		className: "md:col-span-2",
		thumbnail: exp2,
	},
	{
		id: 3,
		title: "Freelance App Dev Project",
		desc: "Cross-platform app developer, Bringing complex FinTech & AgriTech solutions to life using react-native and expo",
		className: "md:col-span-2",
		thumbnail: exp3,
	},
	{
		id: 4,
		title: "Lead Frontend Developer",
		desc: "Developed and maintained user-facing leveraging modern frontend technologies and frameworks.",
		className: "md:col-span-2",
		thumbnail: exp4,
	},
];
