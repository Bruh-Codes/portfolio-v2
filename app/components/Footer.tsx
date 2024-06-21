import { FaLocationArrow } from "react-icons/fa6";
import footerGrid from "@/public/footer-grid.svg";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiBuymeacoffee } from "react-icons/si";
import Image from "next/image";
import MagicButton from "./ui/MagicButton";
import Link from "next/link";

const Footer = () => {
	const socialMedia = [
		{
			id: 1,
			icon: (
				<FaInstagram
					size={25}
					className="group-hover:text-white text-white/70 transition-all duration-200"
				/>
			),
			link: "https://www.instagram.com/jnr_19/",
		},
		{
			id: 2,
			icon: (
				<FaXTwitter
					size={25}
					className="group-hover:text-white text-white/70 transition-all duration-200"
				/>
			),
			link: "https://x.com/Kamas_DEV",
		},
		{
			id: 3,
			icon: (
				<FaGithub
					size={25}
					className="group-hover:text-white text-white/70 transition-all duration-200"
				/>
			),
			link: "https://github.com/Kamasah-Dickson",
		},
		{
			id: 4,
			icon: (
				<FaLinkedin
					size={25}
					className="group-hover:text-white text-white/70 transition-all duration-200"
				/>
			),
			link: "https://www.linkedin.com/in/kamasah-dickson-8506a6230/",
		},
		{
			id: 5,
			icon: (
				<SiBuymeacoffee
					size={25}
					className="group-hover:text-white text-white/70 transition-all duration-200"
				/>
			),
			link: "https://buymeacoffee.com/kamasahdickson",
		},
	];
	return (
		<footer
			className="footer-bg px-5 w-full h-full max-w-[1200px] mx-auto overflow-clip pt-20 pb-10 relative"
			id="contact"
		>
			<div className="flex flex-col items-center">
				<h1 className="text-center md:max-w-2xl lg:max-w-3xl font-semibold text-4xl md:text-5xl">
					Ready to take your{" "}
					<span className="text-lightPurple">digital presence</span> to the{" "}
					<span className="text-lightPurple">next level?</span>
				</h1>
				<p className="text-white-200 md:mt-10 my-5 text-center max-w-lg">
					Reach out to me today and let&apos;s discuss how I can help you
					achieve your goals.
				</p>
				<a href="mailto:kamasahdickson19@gmail.com">
					<MagicButton
						title="Let's get in touch"
						icon={<FaLocationArrow />}
						iconPosition="right"
					/>
				</a>
			</div>
			<div className="flex mt-16 md:flex-row gap-5 flex-col justify-between items-center">
				<p className="md:text-base text-sm md:font-normal text-white/70 font-light">
					Copyright © 2024 Kamasah Dickson
				</p>

				<div className="flex items-center md:gap-3 gap-6 group">
					{socialMedia?.map((info) => (
						<a
							target="_blank"
							href={info.link}
							key={info.id}
							className="w-10 h-10 shadow-inner border-none bg-darkPurple shadow-white/15 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 border-white/30 rounded-lg border "
						>
							{info.icon}
						</a>
					))}
				</div>
			</div>
		</footer>
	);
};

export default Footer;
