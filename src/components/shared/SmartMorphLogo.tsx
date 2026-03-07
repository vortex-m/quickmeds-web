"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function SmartMorphLogo() {
	const svgRef = useRef<SVGSVGElement | null>(null);

	useEffect(() => {
		const svgElement = svgRef.current;
		if (!svgElement) {
			return;
		}

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({
				repeat: -1,
				repeatDelay: 0.3,
				defaults: { ease: "power1.inOut" },
			});

			tl.to(".smart-logo-bot", {
				y: -2,
				duration: 0.55,
				yoyo: true,
				repeat: 1,
			})
				.to(
					".smart-logo-eye",
					{
						scaleY: 0.2,
						transformOrigin: "center center",
						duration: 0.08,
						yoyo: true,
						repeat: 1,
					},
					"<0.18",
				)
				.to(".smart-logo-bot", {
					rotate: 2,
					duration: 0.15,
					transformOrigin: "center center",
					yoyo: true,
					repeat: 1,
				}, "<");
		}, svgElement);

		return () => ctx.revert();
	}, []);

	return (
		<span className="smart-logo-lockup" aria-hidden="true">
			<svg
				ref={svgRef}
				className="smart-logo-svg"
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<g className="smart-logo-bot">
					<path d="M12 8V4H8" />
					<rect width="16" height="12" x="4" y="8" rx="2" />
					<path d="M2 14h2" />
					<path d="M20 14h2" />
					<path className="smart-logo-eye" d="M9 13v2" />
					<path className="smart-logo-eye" d="M15 13v2" />
				</g>
			</svg>
			<span className="smart-logo-label">Smart Healthcare</span>
		</span>
	);
}
