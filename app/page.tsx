import Grid from "./components/Grid";
import Hero from "./components/Hero";
import { FloatingNavbar } from "./components/ui/FloatingNavbar";
import { FaHome } from "react-icons/fa";
export default function Home() {
	return (
		<main className="bg-darkPurple relative text-white overflow-x-clip ">
			<FloatingNavbar
				navItems={[
					{ name: "Home", link: "/", icon: <FaHome color="white" size={20} /> },
					{ name: "About", link: "/about" },
					{ name: "Projects", link: "/projects" },
				]}
			/>
			<Hero />
			<Grid />
		</main>
	);
}
