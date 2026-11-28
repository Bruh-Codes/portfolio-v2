"use client";
import { useState } from "react";
import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./ui/MagicButton";

const EMAIL = "kamasahdickson19@gmail.com";

// Opens the visitor's mail app and also copies the address, so the click still
// does something useful on devices that have no mail app set up.
const ContactButton = () => {
	const [copied, setCopied] = useState(false);

	const handleClick = () => {
		navigator.clipboard
			?.writeText(EMAIL)
			.then(() => {
				setCopied(true);
				setTimeout(() => setCopied(false), 3000);
			})
			.catch(() => {});
		window.location.href = `mailto:${EMAIL}`;
	};

	return (
		<MagicButton
			title={copied ? "Email copied to clipboard!" : "Let's get in touch"}
			icon={<FaLocationArrow />}
			iconPosition="right"
			handleClick={handleClick}
		/>
	);
};

export default ContactButton;
