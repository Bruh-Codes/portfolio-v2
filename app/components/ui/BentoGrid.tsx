import { cn } from "@/utils/cn";
import { ClassValue } from "clsx";
import Image from "next/image";
import countryBg from "@/public/globe-bg.svg";
import codingImg from "@/public/codebg.svg";
import MagicButton from "./MagicButton";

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
	description,
	id,
	desc,
	img,
	imgClassName,
	titleClassName,
	spareText,
	backgroundImg,
}: {
	className?: ClassValue;
	description?: string | React.ReactNode;
	id?: number;
	title?: string;
	desc?: string;
	img?: string;
	imgClassName?: ClassValue;
	titleClassName?: ClassValue;
	backgroundImg?: boolean;
	spareText?: string;
}) => {
	return (
		// return id === 2 ? (
		// 	<div
		// 		className={cn("grid grid-cols-1 gap-5 h-[300px] md:h-full", className)}
		// 		style={{
		// 			backgroundColor:
		// 				"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
		// 			background: "rgb(4,7,29)",
		// 		}}
		// 	>
		// 		<div
		// 		// className={cn(
		// 		// 	"relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 bg-no-repeat bg-center md:bg-150% bg-170% bg-size shadow-input dark:shadow-none space-y-4 "
		// 		// )}
		// 		>
		// 			{/* <h2
		// 				className="text-xl px-5 absolute top-5 md:top-3 font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento:translate-x-2 max-w-sm md:max-w-full

		// 			"
		// 			>
		// 				{title}
		// 			</h2> */}
		// 			<Image
		// 				className="select-none hidden !m-0 h-full w-full absolute top-0"
		// 				src={countryBg}
		// 				alt="globe"
		// 			/>
		// 		</div>
		// 		<div
		// 			// className={cn(
		// 			// 	"relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 bg-no-repeat bg-center md:bg-150% bg-170% bg-size shadow-input dark:shadow-none space-y-4"
		// 			// )}
		// 			style={{
		// 				backgroundColor:
		// 					"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
		// 				background: "rgb(4,7,29)",
		// 			}}
		// 		>
		// 			<h2
		// 				className="text-xl m-4 font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento:translate-x-2 max-w-sm md:max-w-[200px]

		// 				"
		// 			>
		// 				{spareText}
		// 			</h2>
		// 			<Image
		// 				className="select-none  hidden !m-0 absolute -top-6 right-0 w-[300px] h-auto"
		// 				src={codingImg}
		// 				alt="code"
		// 			/>
		// 		</div>
		// 	</div>
		// ) : id === 4 ? (
		// 	<div className={cn("grid grid-cols-1 gap-5", className)}>
		// 		<div
		// 			// className={cn(
		// 			// 	"row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 bg-no-repeat bg-center md:bg-150% bg-170% bg-size shadow-input dark:shadow-none justify-between flex flex-col space-y-4 h-full"
		// 			// )}
		// 			style={{
		// 				backgroundColor:
		// 					"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
		// 				background: "rgb(4,7,29)",
		// 			}}
		// 		>
		// 			{/* <h2
		// 				className="text-xl px-5 absolute top-5 md:top-3 font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento:translate-x-2 max-w-xs

		// 	"
		// 			>
		// 				{title}
		// 			</h2> */}
		// 			<Image
		// 				className="select-none hidden !m-0 h-full w-full absolute top-0"
		// 				src={countryBg}
		// 				alt="globe"
		// 			/>
		// 		</div>
		// 		<div
		// 			// className={cn(
		// 			// 	"row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 bg-no-repeat bg-center md:bg-150% bg-170% bg-size shadow-input dark:shadow-none flex flex-col space-y-4 md:h-full"
		// 			// )}
		// 			style={{
		// 				backgroundColor:
		// 					"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
		// 				background: "rgb(4,7,29)",
		// 			}}
		// 		>
		// 			<h2
		// 				className="text-xl font-sans font-bold transition duration-200 text-neutral-600 dark:text-neutral-200 group-hover/bento:translate-x-2 max-w-[200px] mx-auto text-center

		// 		"
		// 			>
		// 				{spareText}
		// 			</h2>
		// 			{/* <MagicButton
		// 				otherClassNames="text-md font-semibold active:scale-[1.003]"
		// 				// icon={<FaLocationArrow size={20} color="white" />}
		// 				iconPosition="right"
		// 				title="Copy my email address"
		// 			/> */}
		// 		</div>
		// 	</div>
		// ) : (
		<div
			className={cn(
				"row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 bg-no-repeat bg-center md:bg-150% bg-170% shadow-input dark:shadow-none flex flex-col space-y-4 h-[300px] md:h-full",
				className
			)}
			style={
				backgroundImg
					? {
							backgroundImage: `url('/shop-img.jpg')`,
					  }
					: {
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							background: "rgb(4,7,29)",
					  }
			}
		>
			<div
				className={`${
					id === 1
						? "flex h-full items-end max-w-lg group-hover/bento:scale-[1.04]"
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
		</div>
	);
};
