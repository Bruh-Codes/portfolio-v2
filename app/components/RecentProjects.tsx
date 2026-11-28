import { featuredProjects, githubUrl } from "@/data";
import React from "react";
import { PinContainer } from "./ui/3d-pin";
import Image from "next/image";
import { FaGithub, FaLocationArrow } from "react-icons/fa";
import gradientBg from "@/public/gradientbg.svg";

const RecentProjects = () => {
	return (
		<div className="py-20" id="projects">
			<h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold">
				A Selection Of <span className="text-lightPurple">Recent Projects</span>
			</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 mt-6 px-4 max-w-7xl mx-auto justify-items-center">
				{featuredProjects.map(({ id, title, subtitle, des, img, tags, liveUrl, badge }) => {
					const href = liveUrl ?? githubUrl;
					return (
						<PinContainer
							key={id}
							title={liveUrl ? liveUrl.replace("https://", "") : title}
							href={href}
							containerClassName="w-fit"
							flatBelow={0.63}
						>
							<div className="w-[75vw] sm:w-[15.5rem]">
								<div className="relative w-full h-36 mb-4 overflow-clip rounded-2xl bg-[#13162d]">
									<Image
										src={gradientBg}
										alt=""
										className="absolute w-full h-full object-cover"
									/>
									<Image
										src={img}
										alt={`${title} screenshot`}
										fill
										sizes="250px"
										className="object-cover object-center p-1 rounded-2xl"
									/>
									{badge && (
										<span className="absolute top-2 left-2 z-10 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-lightPurple border border-lightPurple/30">
											🏆 {badge}
										</span>
									)}
								</div>

								<h3 className="font-bold text-lg line-clamp-1">{title}</h3>
								<p className="text-xs text-lightPurple">{subtitle}</p>
								<p className="text-sm font-light line-clamp-2 mt-2 text-[#BEC1DD]">
									{des}
								</p>

								<div className="flex items-end justify-between gap-2 mt-4">
									<div className="flex flex-wrap gap-1">
										{tags.slice(0, 3).map((tag) => (
											<span
												key={tag}
												className="rounded-full border border-white/[.2] bg-black px-2 py-0.5 text-[11px] text-neutral-300"
											>
												{tag}
											</span>
										))}
									</div>
									{liveUrl && (
										<a
											href={liveUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="flex shrink-0 items-center gap-1.5 text-sm text-purple"
										>
											Live
											<FaLocationArrow size={11} color="#CBACF9" />
										</a>
									)}
								</div>
							</div>
						</PinContainer>
					);
				})}

				<PinContainer title="github.com/Bruh-Codes" href={githubUrl} containerClassName="w-fit"
							flatBelow={0.63}>
					<div className="w-[75vw] sm:w-[15.5rem]">
						<div className="relative flex w-full h-36 mb-4 items-center justify-center overflow-clip rounded-2xl bg-[#13162d]">
							<Image
								src={gradientBg}
								alt=""
								className="absolute w-full h-full object-cover"
							/>
							<FaGithub size={56} className="relative text-white" />
						</div>
						<h3 className="font-bold text-lg">More on GitHub</h3>
						<p className="text-xs text-lightPurple">Open source &amp; side projects</p>
						<p className="text-sm font-light line-clamp-2 mt-2 text-[#BEC1DD]">
							Explore the rest of my projects, experiments and contributions.
						</p>
						<div className="flex justify-end mt-4">
							<a
								href={githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-1.5 text-sm text-purple"
							>
								View GitHub
								<FaLocationArrow size={11} color="#CBACF9" />
							</a>
						</div>
					</div>
				</PinContainer>
			</div>
		</div>
	);
};

export default RecentProjects;
