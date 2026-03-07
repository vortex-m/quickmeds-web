"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type AnimatedStatValueProps = {
	target: number;
	suffix: string;
};

export function AnimatedStatValue({ target, suffix }: AnimatedStatValueProps) {
	const [value, setValue] = useState(0);
	const valueRef = useRef<HTMLSpanElement | null>(null);

	useEffect(() => {
		const element = valueRef.current;
		if (!element) {
			return;
		}

		let hasAnimated = false;
		let tween: gsap.core.Tween | null = null;

		const observer = new IntersectionObserver(
			(entries) => {
				const [entry] = entries;
				if (!entry?.isIntersecting || hasAnimated) {
					return;
				}

				hasAnimated = true;
				const counter = { current: 0 };
				tween = gsap.to(counter, {
					current: target,
					duration: 1.4,
					ease: "power2.out",
					onUpdate: () => {
						setValue(Math.round(counter.current));
					},
				});

				observer.disconnect();
			},
			{ threshold: 0.35 },
		);

		observer.observe(element);

		return () => {
			observer.disconnect();
			tween?.kill();
		};
	}, [target]);

	return <span ref={valueRef}>{`${value}${suffix}`}</span>;
}
