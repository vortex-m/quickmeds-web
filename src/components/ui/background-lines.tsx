import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BackgroundLinesProps = {
	children: ReactNode;
	className?: string;
};

export function BackgroundLines({ children, className }: BackgroundLinesProps) {
	return (
		<div className={cn("background-lines relative w-full", className)}>
			<div aria-hidden="true" className="background-lines-grid" />
			<div aria-hidden="true" className="background-lines-glow" />
			<div aria-hidden="true" className="medical-doodles-layer">
				<span className="medical-doodle doodle-ambulance-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M10 10H6" />
						<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
						<path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
						<path d="M8 8v4" />
						<path d="M9 18h6" />
						<circle cx="17" cy="18" r="2" />
						<circle cx="7" cy="18" r="2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-briefcase-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M12 11v4" />
						<path d="M14 13h-4" />
						<path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
						<path d="M18 6v14" />
						<path d="M6 6v14" />
						<rect width="20" height="14" x="2" y="6" rx="2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-activity-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-ambulance-2" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M10 10H6" />
						<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
						<path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
						<path d="M8 8v4" />
						<path d="M9 18h6" />
						<circle cx="17" cy="18" r="2" />
						<circle cx="7" cy="18" r="2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-briefcase-2" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M12 11v4" />
						<path d="M14 13h-4" />
						<path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
						<path d="M18 6v14" />
						<path d="M6 6v14" />
						<rect width="20" height="14" x="2" y="6" rx="2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-activity-2" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-dna-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="m10 16 1.5 1.5" />
						<path d="m14 8-1.5-1.5" />
						<path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
						<path d="m16.5 10.5 1 1" />
						<path d="m17 6-2.891-2.891" />
						<path d="M2 15c6.667-6 13.333 0 20-6" />
						<path d="m20 9 .891.891" />
						<path d="M3.109 14.109 4 15" />
						<path d="m6.5 12.5 1 1" />
						<path d="m7 18 2.891 2.891" />
						<path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
					</svg>
				</span>

				<span className="medical-doodle doodle-dna-2" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="m10 16 1.5 1.5" />
						<path d="m14 8-1.5-1.5" />
						<path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
						<path d="m16.5 10.5 1 1" />
						<path d="m17 6-2.891-2.891" />
						<path d="M2 15c6.667-6 13.333 0 20-6" />
						<path d="m20 9 .891.891" />
						<path d="M3.109 14.109 4 15" />
						<path d="m6.5 12.5 1 1" />
						<path d="m7 18 2.891 2.891" />
						<path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
					</svg>
				</span>

				<span className="medical-doodle doodle-siren-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M7 18v-6a5 5 0 1 1 10 0v6" />
						<path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
						<path d="M21 12h1" />
						<path d="M18.5 4.5 18 5" />
						<path d="M2 12h1" />
						<path d="M12 2v1" />
						<path d="m4.929 4.929.707.707" />
						<path d="M12 12v6" />
					</svg>
				</span>

				<span className="medical-doodle doodle-square-activity-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<rect width="18" height="18" x="3" y="3" rx="2" />
						<path d="M17 12h-2l-2 5-2-10-2 5H7" />
					</svg>
				</span>

				<span className="medical-doodle doodle-clipboard-minus-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
						<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
						<path d="M9 14h6" />
					</svg>
				</span>

				<span className="medical-doodle doodle-stethoscope-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M11 2v2" />
						<path d="M5 2v2" />
						<path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
						<path d="M8 15a6 6 0 0 0 12 0v-3" />
						<circle cx="20" cy="10" r="2" />
					</svg>
				</span>

				<span className="medical-doodle doodle-shield-plus-1" role="presentation">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
						<path d="M9 12h6" />
						<path d="M12 9v6" />
					</svg>
				</span>
			</div>
			<div className="background-lines-content relative z-10">{children}</div>
		</div>
	);
}
