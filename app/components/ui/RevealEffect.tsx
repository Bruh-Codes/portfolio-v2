import { cn } from "@/utils/cn";

export const RevealEffect = ({
	containerClassName,
}: {
	containerClassName?: string;
}) => {
	return (
		<div className={cn("h-full relative bg-white w-full", containerClassName)}>
			<div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-[84%]" />
		</div>
	);
};
