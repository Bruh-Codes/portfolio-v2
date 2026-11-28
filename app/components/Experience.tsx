import React from "react";

import { workExperience } from "@/data";
import Image from "next/image";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
	return (
		<div id="experience" className="py-24 w-full max-w-[1200px] mx-auto px-5">
			<h2 className="font-bold lg:text-4xl text-2xl text-center md:text-3xl line-clamp-1">
				My <span className="text-lightPurple">work experience</span>
			</h2>

			<div className="w-full mt-12 grid md:grid-cols-2 grid-cols-1 gap-6">
				{workExperience.map((card) => (
					<Button
						containerClassName="w-full h-full"
						key={card.id}
						duration={10000 + card.id * 2500}
						borderRadius="1.25rem"
						style={{
							background: "rgb(4,7,29)",
							backgroundColor:
								"linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
							borderRadius: `calc(1.25rem * 0.96)`,
						}}
						className="flex-1 justify-start text-white border-slate-800"
					>
						<div className="flex w-full flex-row gap-5 items-center p-5 md:px-7 md:py-6">
							<Image
								src={card.thumbnail}
								alt=""
								className="w-14 md:w-20 shrink-0"
							/>
							<div>
								<h3 className="text-start text-lg font-bold leading-snug">{card.title}</h3>
								<p className="text-start text-sm font-medium text-lightPurple">
									{card.company}
								</p>
								<p className="text-start text-white-100 mt-2 text-sm font-normal">
									{card.desc}
								</p>
							</div>
						</div>
					</Button>
				))}
			</div>
		</div>
	);
};

export default Experience;
