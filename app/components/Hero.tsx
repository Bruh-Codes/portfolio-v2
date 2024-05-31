"use client";

import MagicButton from "../components/ui/MagicButton";
import { Spotlight } from "../components/ui/SpotLight";
import { TextGenerateEffect } from "../components/ui/TextGenerateEffect";
import { FaLocationArrow } from "react-icons/fa";

const Hero = () => {
	const handleClick = () => {
		const project = document.getElementById("projects");
		if (project) {
			project.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<div>
			<div className=" h-full absolute inset-0 w-full dark:bg-black/5 bg-white/10  dark:bg-grid-white/[0.02] bg-grid-black/[0.02] flex items-center justify-center"></div>
			<Spotlight
				className=" -top-24 -left-10 md:left-16 md:-top-52 h-screen "
				fill="white"
			/>

			<Spotlight className="h-screen top-24 left-full" fill="blue" />
			<Spotlight className="h-[95vh] -top-5 left-52" fill="purple" />
			<div className="md:min-h-[85vh] grid place-content-center text-center py-20 z-10 max-w-[89vw] mx-auto md:max-w-3xl">
				<h1 className="tracking-widest uppercase text-blue-100 max-w-80 mx-auto text-xs">
					I Build Dynamic Web Experiences
				</h1>
				<h2>
					<TextGenerateEffect
						className="text-center md:max-w-2xl lg:max-w-3xl font-semibold text-4xl md:text-5xl"
						words={
							"Bridging the Gap Between Vision and Usability. I Engineer Seamless Experiences"
						}
					/>
				</h2>
				<p className="my-4 tracking-wider text-md md:text-xl max-w-sm text-blue-100 md:max-w-[350px] mx-auto">
					Hi! I’m Dickson, A Frontend Engineer Based In Ghana.
				</p>

				<MagicButton
					handleClick={handleClick}
					otherClassNames="text-md font-medium active:scale-[1.003]"
					icon={<FaLocationArrow size={20} color="white" />}
					iconPosition="right"
					title="See My Work"
				/>
			</div>
		</div>
	);
};

export default Hero;
