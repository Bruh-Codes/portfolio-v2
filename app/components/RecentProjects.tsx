import { projects } from "@/data";
import React from "react";
import { PinContainer } from "./ui/3d-pin";
import Image from "next/image";
import { FaLocationArrow } from "react-icons/fa";
import gradientBg from "@/public/gradientbg.svg";

const RecentProjects = () => {
	return (
		<div className="py-20" id="projects">
			<h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold">
				A Selection Of <span className="text-lightPurple">Recent Projects</span>
			</h1>
			<div className="flex flex-col md:flex-row md:flex-wrap gap-[4.5rem] mt-10 p-4 items-center justify-center">
				{projects.map(({ des, id, img, href, title, iconLists, liveUrl }) => {
					return (
						<div key={id} className="w-full md:w-fit h-fit">
							<PinContainer
								title={title}
								href={href}
								className="relative"
								containerClassName="w-full h-fit"
							>
								<div className="relative flex items-center justify-center sm:w-96 w-[80vw] h-[30vh] mb-10 overflow-clip">
									<div className="relative w-full h-full overflow-clip lg:rounded-3xl bg-[#13162d]">
										<Image
											src={gradientBg}
											alt="background"
											className="absolute w-full h-full object-cover"
										/>
										<a
											target="_blank"
											href={href}
											className="p-1 z-10 relative"
										>
											<Image className="h-auto w-full" src={img} alt="" />
										</a>
									</div>
								</div>
								<h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
									{title}
								</h1>

								<p
									className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
									style={{
										color: "#BEC1DD",
										margin: "1vh 0",
									}}
								>
									{des}
								</p>
								<div className="flex items-center justify-between mt-7 mb-3">
									<div className="flex items-center">
										{iconLists.map((icon, index) => (
											<div
												key={index}
												className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
												style={{
													transform: `translateX(-${5 * index + 2}px)`,
												}}
											>
												<Image src={icon} alt="icon5" className="p-2" />
											</div>
										))}
									</div>

									<div className="flex justify-center items-center">
										<a
											href={liveUrl}
											target="_blank"
											className="flex lg:text-xl md:text-xs text-sm text-purple"
										>
											Check Live Site
										</a>
										<FaLocationArrow className="ms-3" color="#CBACF9" />
									</div>
								</div>
							</PinContainer>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default RecentProjects;
