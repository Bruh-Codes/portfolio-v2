"use client";
import { cn } from "@/utils/cn";
import Image from "next/image";
import countryBg from "@/public/globe-bg.svg";
import codingImg from "@/public/codebg.svg";
import MagicButton from "./MagicButton";
import codeSkeleton from "@/public/code-skeleton.svg";
import { GradientBg } from "./GradientBg";
import Lottie from "react-lottie";
import { useState } from "react";
import animationData from "@/data/confetti.json";
import { IoCopyOutline } from "react-icons/io5";
import gridBg from "@/public/grid.svg";
import aiImage from "@/public/AI.svg";
import { gridProps } from "@/data";

export const BentoGrid = ({
	className,
	children,
}: {
	className?: string;
	children?: React.ReactNode;
}) => {
	return (
		<div
			className={cn(
				"grid relative md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
				className
			)}
		>
			{children}
		</div>
	);
};

export const BentoGridItem = ({
	className,
	title,
	id,
	desc,
	backgroundImg,
	spareText,
}: gridProps) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		await navigator.clipboard
			.writeText("kamasahdickson19@gmail.com")
			.then(() => {
				setCopied(true);
			});
	};

	return (
		<div
			className={cn(
				"relative overflow-clip rounded-3xl hover:shadow-xl group/bento transition duration-200 bg-no-repeat bg-center bg-240% md:bg-150% sm:bg-170% shadow-input dark:shadow-none flex flex-col space-y-4 h-[300px] md:h-full",
				className,
				{ "border-white/[0.1] border": id != 3 && id != 2 }
			)}
			style={
				backgroundImg
					? {
							backgroundImage: `url('/shop-img.jpg')`,
					  }
					: id !== 3 && id !== 2
					? {
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
					  }
					: {}
			}
		>
			{id === 3 ? (
				<div
					className={"flex flex-col gap-6 h-full md:row-start-2 lg:row-start-1"}
				>
					<div
						className="border-white/[0.1] overflow-clip relative  group/bento-flex border h-full rounded-3xl"
						style={{
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
						}}
					>
						<h2
							className="text-xl m-3 font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento-flex:translate-x-2 max-w-xs

			"
						>
							{title}
						</h2>
						<Image
							className="select-none !m-0 h-full w-full absolute inset-0 top-3"
							src={countryBg}
							alt="globe"
						/>
					</div>
					<div
						className="border-white/[0.1] relative overflow-clip group/bento-flex border h-full rounded-3xl"
						style={{
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
						}}
					>
						<h2
							className="text-xl font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento-flex:translate-x-2 max-w-xs m-3

			"
						>
							{spareText}
						</h2>
						<Image
							className="select-none  !m-0 absolute top-0 md:-top-2 right-0 w-[300px] h-auto"
							src={codingImg}
							alt="code"
						/>
					</div>
				</div>
			) : id === 2 ? (
				<div className="flex flex-col gap-6 h-full md:row-start-2">
					<div
						className="border-white/[0.1] overflow-clip relative  group/bento-flex border h-full rounded-3xl"
						style={{
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
						}}
					>
						<h2
							className="text-2xl m-3 font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento-flex:translate-x-2 max-w-xs

			"
						>
							{title}
						</h2>
						<Image
							className="select-none  !m-0 absolute -top-5  right-0 w-[400px] h-auto"
							src={codeSkeleton}
							alt="code"
						/>
					</div>
					<div
						className="border-white/[0.1] relative overflow-clip transition border h-full rounded-3xl"
						style={{
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
						}}
					>
						<GradientBg handleCopy={handleCopy}>
							<h2 className="text-xl font-sans font-bold text-center mx-auto duration-200 text-neutral-600 dark:text-neutral-200 max-w-xs m-3">
								{spareText}
								<div className="absolute bottom-0 right-0 top-0 left-0">
									<Lottie
										options={{
											loop: copied,
											autoplay: copied,
											animationData,
											rendererSettings: {
												preserveAspectRatio: "xMidYMid slice",
											},
										}}
									/>
								</div>
							</h2>
							<MagicButton
								title={copied ? "Email Copied" : "Copy My Email"}
								handleClick={handleCopy}
								icon={<IoCopyOutline color="white" size={20} />}
								iconPosition="left"
								otherClassNames="bg-[#161a31] z-10"
							/>
						</GradientBg>
					</div>
				</div>
			) : id === 4 ? (
				<div
					className="flex items-center justify-center flex-col sm:flex-row gap-5 relative overflow-clip group/bento-flex h-full rounded-3xl md:col-span-2"
					style={{
						backgroundColor:
							"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
						background: "rgb(4,7,29)",
					}}
				>
					<div className="flex-[2] mx-5">
						<h2
							className="text-lg tracking-widest m-3 font-sans font-normal uppercase transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento-flex:translate-x-2 max-w-xs

						"
						>
							{title}
						</h2>
						<h2
							className="text-2xl lg:text-4xl font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento-flex:translate-x-2 max-w-md

	"
						>
							{spareText}
						</h2>
					</div>

					<Image
						className="select-none !m-0 flex-[2] absolute sm:relative sm:bottom-0 -bottom-28 min-[470px]:-bottom-20 md:relative w-[250px] md:w-full h-full transition group-hover/bento-flex:-translate-x-2"
						src={aiImage}
						alt="Ai"
					/>
					<Image
						className="select-none  !m-0 absolute inset-0 w-full h-full"
						src={gridBg}
						alt=""
					/>
				</div>
			) : (
				<div
					className={`${
						id === 1
							? "flex h-full items-end max-w-lg group-hover/bento:scale-[1.04] md:col-span-2 row-start-1"
							: "group-hover/bento:translate-x-2"
					} transition duration-200`}
				>
					<h2
						className={`${
							id == 1 ? "text-2xl md:text-4xl m-10" : "text-xl m-2"
						}   'font-sans font-bold text-neutral-600 dark:text-neutral-200`}
					>
						{title}
					</h2>
					{desc && (
						<div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
							{desc}
						</div>
					)}
				</div>
			)}
		</div>
	);
};
