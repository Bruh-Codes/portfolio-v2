import { cn } from "@/utils/cn";
import React from "react";

interface buttonProps {
	title: string;
	icon?: React.ReactNode;
	iconPosition?: "left" | "right";
	handleClick?: () => void;
	otherClassNames?: string;
}

const MagicButton = ({
	title,
	icon,
	iconPosition,
	handleClick,
	otherClassNames,
}: buttonProps) => {
	return (
		<button
			onClick={handleClick}
			className={cn(
				`"w-fit mx-auto relative flex gap-5 h-10 overflow-hidden rounded-lg p-[1px] focus:outline-none focus:ring-2`,
				otherClassNames
			)}
		>
			<span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
			<span
				className={cn(
					"flex gap-3 h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 py-1 text-sm font-medium text-white backdrop-blur-3xl",
					otherClassNames
				)}
			>
				{iconPosition === "left" && icon}
				{title}
				{iconPosition === "right" && icon}
			</span>
		</button>
	);
};

export default MagicButton;
