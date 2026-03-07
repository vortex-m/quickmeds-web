"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type FocusCard = {
	title: string;
	src: string;
	desc?: string;
	tag?: string;
};

type FocusCardsProps = {
	cards: FocusCard[];
};

export function FocusCards({ cards }: FocusCardsProps) {
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	return (
		<div className="focus-cards-grid">
			{cards.map((card, index) => {
				const isActive = activeIndex === index;
				const isDimmed = activeIndex !== null && activeIndex !== index;

				return (
					<article
						key={card.title}
						className={cn(
							"focus-card-item",
							isActive && "is-active",
							isDimmed && "is-dimmed"
						)}
						onMouseEnter={() => setActiveIndex(index)}
						onMouseLeave={() => setActiveIndex(null)}
						onFocus={() => setActiveIndex(index)}
						onBlur={() => setActiveIndex(null)}
						tabIndex={0}
					>
						<div
							className="focus-card-media"
							style={{ backgroundImage: `url(${card.src})` }}
						/>
						<div className="focus-card-overlay" />
						<div className="focus-card-content">
							{card.tag && <span className="focus-card-tag">{card.tag}</span>}
							<h4>{card.title}</h4>
							{card.desc && <p>{card.desc}</p>}
						</div>
					</article>
				);
			})}
		</div>
	);
}
