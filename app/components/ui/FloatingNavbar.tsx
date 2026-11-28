"use client";
import React, { useEffect, useState } from "react";
import {
	motion,
	AnimatePresence,
	useScroll,
	useMotionValueEvent,
} from "framer-motion";
import { FaDownload } from "react-icons/fa";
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
	const [active, setActive] = useState(navItems[0]?.id);

	const handleScrollIntoView = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	// Highlight the section currently in view (the first item is the whole page).
	useEffect(() => {
		const updateActive = () => {
			const marker = window.innerHeight * 0.4;
			let current = navItems[0]?.id;
			for (const item of navItems.slice(1)) {
				const el = document.getElementById(item.id);
				if (el && el.getBoundingClientRect().top <= marker) current = item.id;
			}
			setActive(current);
		};
		updateActive();
		window.addEventListener("scroll", updateActive, { passive: true });
		return () => window.removeEventListener("scroll", updateActive);
	}, [navItems]);

	useMotionValueEvent(scrollYProgress, "change", (current) => {
		if (typeof current === "number") {
			const direction = current - (scrollYProgress.getPrevious() ?? 0);

			if (scrollYProgress.get() < 0.05) {
				setVisible(false);
			} else {
				setVisible(direction < 0);
			}
		}
	});

	return (
		<AnimatePresence mode="wait">
			<motion.nav
				initial={{ opacity: 1, y: -100 }}
				animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
				transition={{ duration: 0.25, ease: "easeOut" }}
				className={cn(
					"flex max-w-fit fixed top-8 inset-x-0 mx-auto z-[5000] items-center gap-1 p-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45),0_0_24px_rgba(203,172,249,0.12),inset_0_1px_0_rgba(255,255,255,0.08)]",
					className
				)}
			>
				{navItems.map((navItem) => {
					const isActive = active === navItem.id;
					return (
						<button
							onClick={() => handleScrollIntoView(navItem.id)}
							key={navItem.id}
							className={cn(
								"relative rounded-full px-3 sm:px-4 py-2 text-sm font-medium transition-colors duration-200",
								isActive ? "text-white" : "text-neutral-400 hover:text-white"
							)}
						>
							{isActive && (
								<motion.span
									layoutId="nav-active-pill"
									className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
									transition={{ type: "spring", stiffness: 400, damping: 32 }}
								/>
							)}
							<span className="relative z-10">{navItem.name}</span>
						</button>
					);
				})}

				<a
					href="/Kamasah-Dickson-Resume.pdf"
					download="Kamasah-Dickson-Resume.pdf"
					className="ml-1 flex items-center gap-2 rounded-full px-3 sm:px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#7b3fe4] to-[#5b5bf0] hover:brightness-110 active:scale-[0.97] transition"
				>
					<FaDownload size={12} />
					<span className="hidden sm:inline">Resume</span>
				</a>
			</motion.nav>
		</AnimatePresence>
	);
};
