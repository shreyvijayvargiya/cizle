import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.23, 1, 0.32, 1] as const;

function useFinePointer() {
	const [fine, setFine] = useState(false);
	useEffect(() => {
		const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
		const apply = () => setFine(mq.matches);
		apply();
		mq.addEventListener("change", apply);
		return () => mq.removeEventListener("change", apply);
	}, []);
	return fine;
}

/** A card grows a little under the pointer. Feedback only: transform, 180ms, and nothing on touch or reduced motion. */
export function HoverScale({ className, children }: { className?: string; children: ReactNode }) {
	const reduce = useReducedMotion();
	const fine = useFinePointer();
	const on = fine && reduce === false;
	return (
		<motion.div
			className={className}
			initial={false}
			whileHover={on ? { transform: "scale(1.03)", zIndex: 3 } : undefined}
			transition={{ duration: 0.18, ease: EASE }}
		>
			{children}
		</motion.div>
	);
}
