"use client";

import MagicButton from "../components/ui/MagicButton";
import { Spotlight } from "../components/ui/SpotLight";
import { TextGenerateEffect } from "../components/ui/TextGenerateEffect";
import { FaDownload, FaLocationArrow } from "react-icons/fa";

const Hero = () => {
	const handleClick = () => {
		const project = document.getElementById("projects");
		if (project) {
			project.scrollIntoView({ behavior: "smooth" });
		}
	};

	const handleDownload = () => {
		const link = document.createElement("a");
		link.href = "/Kamasah-Dickson-Resume.pdf";
		link.download = "Kamasah-Dickson-Resume.pdf";
		link.click();
	};

	return (
		<div>
			<div className=" h-full absolute inset-0 w-full bg-black/5  bg-grid-white/[0.02] flex items-center justify-center"></div>
			<Spotlight
				className=" -top-24 -left-10 md:left-16 md:-top-52 h-screen "
				fill="white"
			/>

			<Spotlight className="h-screen top-24 left-full" fill="blue" />
			<Spotlight className="h-[95vh] -top-5 left-52" fill="purple" />
			<div className="md:min-h-[85vh] grid place-content-center text-center py-20 z-10 max-w-[89vw] mx-auto md:max-w-3xl">
				<p className="tracking-widest uppercase text-blue-100 max-w-80 mx-auto text-xs">
					Software Engineer
				</p>
				<h1>
					<span className="sr-only">Kamasah Dickson, Software Engineer: </span>
					<TextGenerateEffect
						className="text-center md:max-w-2xl lg:max-w-3xl font-bold text-4xl md:text-5xl lg:text-6xl leading-tight"
						words={"I Build AI Products and Reliable Systems"}
					/>
				</h1>
				<p className="mt-5 mb-8 tracking-wide text-md md:text-lg text-blue-100 mx-auto">
					Hi, I’m Dickson, turning code into scalable, profitable products.
				</p>

				<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
					<MagicButton
						handleClick={handleClick}
						otherClassNames="text-md font-medium active:scale-[1.003] sm:mx-0"
						icon={<FaLocationArrow size={20} color="white" />}
						iconPosition="right"
						title="See My Work"
					/>
					<MagicButton
						handleClick={handleDownload}
						otherClassNames="text-md font-medium active:scale-[1.003] sm:mx-0"
						icon={<FaDownload size={18} color="white" />}
						iconPosition="right"
						title="Download Resume"
					/>
				</div>
			</div>
		</div>
	);
};

export default Hero;
