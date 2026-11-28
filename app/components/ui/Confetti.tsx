"use client";
import { Lottie } from "lottie-react";
import animationData from "@/data/confetti.json";

// Plays the confetti animation once. Loaded client-side only, see BentoGrid.
const Confetti = () => <Lottie src={animationData} autoplay />;

export default Confetti;
