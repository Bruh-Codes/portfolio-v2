import { gridItems } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const Grid = () => {
	return (
		<div id="about" className="py-16 max-w-xl md:max-w-6xl mx-auto px-5">
			<BentoGrid className="grid-cols-1 md:grid-cols-2 gap-6 lg:grid-cols-3">
				{gridItems.map(({ id, title, className, spareText, backgroundImg }) => {
					return (
						<BentoGridItem
							id={id}
							key={title}
							title={title}
							className={className}
							spareText={spareText}
							backgroundImg={backgroundImg}
						/>
					);
				})}
			</BentoGrid>
		</div>
	);
};

export default Grid;
