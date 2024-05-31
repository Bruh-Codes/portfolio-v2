"use client";
import React, { useState } from "react";
import {
	motion,
	AnimatePresence,
	useScroll,
	useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/utils/cn";

export const FloatingNavbar = ({
	navItems,
	className,
}: {
	navItems: {
		name: string;
		id: string;
	}[];
	className?: string;
}) => {
	const { scrollYProgress } = useScroll();
	const [visible, setVisible] = useState(false);

	const handleScrollIntoView = (id: string) => {
		const element = document.getElementById(id);
		console.log(id);
		console.log(element);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	useMotionValueEvent(scrollYProgress, "change", (current) => {
		// Check if current is not undefined and is a number
		if (typeof current === "number") {
			let direction = current! - scrollYProgress.getPrevious()!;

			if (scrollYProgress.get() < 0.05) {
				setVisible(false);
			} else {
				if (direction < 0) {
					setVisible(true);
				} else {
					setVisible(false);
				}
			}
		}
	});

	return (
		<AnimatePresence mode="wait">
			<motion.div
				initial={{
					opacity: 1,
					y: -100,
				}}
				animate={{
					y: visible ? 0 : -100,
					opacity: visible ? 1 : 0,
				}}
				transition={{
					duration: 0.2,
				}}
				className={cn(
					"flex max-w-fit fixed top-10 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full dark:bg-black bg-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] gap-5 px-4 sm:px-8 py-3 items-center justify-center",
					className
				)}
			>
				{navItems.map((navItem: { id: string; name: string }, idx: number) => (
					<button
						onClick={() => handleScrollIntoView(navItem.id)}
						key={`link=${idx}`}
						className={cn(
							"relative dark:text-neutral-50 font-medium items-center flex text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500"
						)}
					>
						<span className="block text-sm">{navItem.name}</span>
					</button>
				))}
			</motion.div>
		</AnimatePresence>
	);
};
