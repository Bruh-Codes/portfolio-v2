"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RevealEffect } from "./ui/RevealEffect";

const AceternityIcon = ({ order }: { order: string }) => {
	return (
		<div>
			<button className="relative inline-flex overflow-hidden rounded-full p-[1px] ">
				<span
					className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
         bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
				/>
				<span
					className="inline-flex h-full w-full cursor-pointer items-center 
        justify-center rounded-full bg-slate-950 px-5 py-2 text-purple backdrop-blur-3xl font-bold text-2xl"
				>
					{order}
				</span>
			</button>
		</div>
	);
};

const Icon = ({ className, ...rest }: any) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 24 24"
			strokeWidth="1.5"
			stroke="currentColor"
			className={className}
			{...rest}
		>
			<path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
		</svg>
	);
};

const Approach = () => {
	return (
		<section id="approach" className="w-full py-12 max-w-[1200px] mx-auto px-5">
			<h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold">
				My <span className="text-lightPurple">approach</span>
			</h2>
			<div className="my-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-4 w-full max-w-6xl mx-auto">
				<Card
					title="Discover & Plan"
					icon={<AceternityIcon order="Phase 1" />}
					des="We define the problem, the users and what success looks like, then map out the system before writing code."
				>
					<RevealEffect containerClassName="bg-emerald-900 rounded-3xl overflow-hidden" />
				</Card>
				<Card
					title="Build & Iterate"
					icon={<AceternityIcon order="Phase 2" />}
					des="I build in small, working pieces and share progress often, so you see real results early and can steer."
				>
					<RevealEffect containerClassName="bg-pink-900 rounded-3xl overflow-hidden" />
				</Card>
				<Card
					title="Launch & Scale"
					icon={<AceternityIcon order="Phase 3" />}
					des="I ship to production with testing and monitoring, then keep improving it as real users arrive."
				>
					<RevealEffect containerClassName="bg-sky-600 rounded-3xl overflow-hidden" />
				</Card>
			</div>
		</section>
	);
};

export default Approach;

const Card = ({
	title,
	icon,
	children,
	des,
}: {
	title: string;
	icon: React.ReactNode;
	children?: React.ReactNode;
	des: string;
}) => {
	const [hovered, setHovered] = React.useState(false);
	return (
		<div
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className="border group/canvas-card flex items-center justify-center
       border-white/[0.2]  w-full p-4 relative h-[26rem] lg:h-[35rem] rounded-3xl "
			style={{
				background: "rgb(4,7,29)",
				backgroundColor:
					"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
			}}
		>
			<Icon className="absolute h-10 w-10 -top-3 -left-3 text-white opacity-30" />
			<Icon className="absolute h-10 w-10 -bottom-3 -left-3 text-white opacity-30" />
			<Icon className="absolute h-10 w-10 -top-3 -right-3 text-white opacity-30" />
			<Icon className="absolute h-10 w-10 -bottom-3 -right-3 text-white opacity-30" />

			<AnimatePresence>
				{hovered && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="h-full w-full absolute inset-0"
					>
						{children}
					</motion.div>
				)}
			</AnimatePresence>

			<div className="relative z-20 px-10">
				<div
					className="text-center group-hover/canvas-card:-translate-y-4 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] 
        group-hover/canvas-card:opacity-0 transition duration-200 min-w-40 mx-auto flex items-center justify-center"
				>
					{icon}
				</div>
				<h2
					className="text-white text-center text-3xl opacity-0 group-hover/canvas-card:opacity-100
         relative z-10 mt-4  font-bold group-hover/canvas-card:text-white 
         group-hover/canvas-card:-translate-y-2 transition duration-200"
				>
					{title}
				</h2>
				<p
					className="text-sm opacity-0 group-hover/canvas-card:opacity-100
         relative z-10 mt-4 group-hover/canvas-card:text-white text-center
         group-hover/canvas-card:-translate-y-2 transition duration-200"
					style={{ color: "#E4ECFF" }}
				>
					{des}
				</p>
			</div>
		</div>
	);
};
