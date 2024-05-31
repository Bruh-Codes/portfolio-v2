import Approach from "./components/Approach";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Grid from "./components/Grid";
import Hero from "./components/Hero";
import RecentProjects from "./components/RecentProjects";
import { FloatingNavbar } from "./components/ui/FloatingNavbar";
export default function Home() {
	return (
		<main
			id="hero"
			className="bg-darkPurple relative text-white overflow-x-clip"
		>
			{/* <FloatingNavbar
				navItems={[
					{ name: "Home", id: "hero" },
					{ name: "About", id: "about" },
					{ name: "Projects", id: "projects" },
					{ name: "Experience", id: "experience" },
				]}
			/>
			<Hero /> */}
			<Grid />
			{/* <RecentProjects />
			<Experience />
			<Approach />
			<Footer /> */}
		</main>
	);
}
