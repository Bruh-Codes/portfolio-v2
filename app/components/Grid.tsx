import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";
import shopImg from "@/public/shop-img.jpg";
import { StaticImageData } from "next/image";

interface gridItemProp {
	id: number;
	title: string;
	description: string;
	className: string;
	backgroundImg: boolean;
	img: string;
	imgClassName: string;
	titleClassName: string;
	spareText: string;
}
const Grid = () => {
	const gridItems: gridItemProp[] = [
		{
			title: "I Build Together Partnering with Clients for Success",
			description: "Explore the birth of groundbreaking ideas and inventions.",
			className: "md:col-span-2 row-start-1",
			id: 1,
			backgroundImg: true,
			img: "",
			imgClassName: "",
			titleClassName: "",
			spareText: "",
		},
		{
			title: "Available Worldwide. Bridging the Communication Gap",
			description: "Dive into the transformative power of technology.",
			className: "md:row-start-2",
			id: 2,
			img: "",
			imgClassName: "",
			titleClassName: "",
			spareText: "Tech enthusiast with a passion for development.",
			backgroundImg: false,
		},
		{
			title: "The Art of Design",
			description: "Discover the beauty of thoughtful and functional design.",
			className: "md:row-start-2 lg:row-start-1",
			id: 3,
			img: "",
			imgClassName: "",
			backgroundImg: false,
			titleClassName: "",
			spareText: "",
		},

		{
			title: "Focused on Usability and Design",
			description: "Join the quest for understanding and enlightenment.",
			className: "md:col-span-2",
			id: 4,
			img: "",
			backgroundImg: false,
			imgClassName: "",
			titleClassName: "",
			spareText: "Do you want to start a project together?",
		},
	];

	return (
		<div className="py-16 max-w-7xl mx-auto px-5">
			<BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
				{gridItems.map(
					({
						id,
						title,
						description,
						className,
						img,
						imgClassName,
						titleClassName,
						spareText,
						backgroundImg,
					}) => {
						return (
							<BentoGridItem
								id={id}
								key={title}
								title={title}
								description={description}
								className={className}
								img={img}
								backgroundImg={backgroundImg}
								imgClassName={imgClassName}
								titleClassName={titleClassName}
								spareText={spareText}
							/>
						);
					}
				)}
			</BentoGrid>
		</div>
	);
};

export default Grid;
