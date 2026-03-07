export function OrangeHealthCard() {
	return (
		<div className="orange-fit-card">
			<div className="orange-fit-header">
				<span className="orange-header-icon" aria-hidden="true">
					<svg viewBox="0 0 48 48" fill="none">
						<path d="M37.99 38.293C37.785 34.785 34.733 32 31 32H17c-3.735 0-6.786 2.785-6.99 6.293m27.98 0A19.94 19.94 0 0 0 44 24c0-11.046-8.954-20-20-20S4 12.954 4 24a19.94 19.94 0 0 0 6.01 14.293m27.98 0A19.935 19.935 0 0 1 24 44a19.935 19.935 0 0 1-13.99-5.707M30 20a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
					</svg>
				</span>
				<p className="orange-header-text">hey how are you</p>
			</div>

			<div className="orange-fit-main">
				<div className="orange-steps-card">
					<svg className="orange-steps-ring" viewBox="0 0 160 160" fill="none" aria-hidden="true">
						<path d="M130.912 130.912a71.997 71.997 0 0 0-10.911-110.778A71.999 71.999 0 0 0 9.383 94.046a72.004 72.004 0 0 0 19.705 36.866" />
						<path className="orange-steps-ring-progress" d="M146.65 52.764A72.004 72.004 0 0 0 69.647 8.748a71.998 71.998 0 0 0-40.559 122.164" pathLength="100" />
					</svg>
					<p>
						<span className="orange-steps-value">1729 / 2500</span>
						<span className="orange-steps-label">Steps</span>
					</p>
				</div>

				<div className="orange-fit-side">
					<div className="orange-swap-card">
						<div className="orange-swap-icon">
							<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
								<path d="m11 32 7-9 6 9 6-9 5 8h9" />
								<path d="M44 19c0-6.075-4.925-11-11-11-3.72 0-7.01 1.847-9 4.674A10.987 10.987 0 0 0 15 8C8.925 8 4 12.925 4 19c0 11 13 21 20 23.326 1.194-.397 2.562-1.016 4.01-1.826" />
							</svg>
						</div>
						<p className="orange-swap-text">98 bpm</p>
					</div>

					<div className="orange-swap-card">
						<div className="orange-swap-icon">
							<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
								<path d="M35.99 30.814c-10.37 0-18.807-8.437-18.807-18.808 0-3.242.869-6.383 2.582-9.336A1.775 1.775 0 0 0 17.738.073 24.833 24.833 0 0 0 5.04 8.7C1.743 12.976 0 18.096 0 23.508c0 13.503 10.985 24.489 24.488 24.489 5.412 0 10.533-1.742 14.81-5.04a24.817 24.817 0 0 0 8.632-12.69 1.774 1.774 0 0 0-.61-1.889 1.776 1.776 0 0 0-1.98-.142c-2.977 1.71-6.122 2.578-9.35 2.578Z" />
							</svg>
						</div>
						<p className="orange-swap-text">7.5 hrs</p>
					</div>
				</div>
			</div>

			<div className="orange-fit-bottom-row">
				<div className="orange-swap-card orange-bottom-card">
					<div className="orange-swap-icon">
						<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
							<path d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Z" />
							<path d="M18.804 27a5.999 5.999 0 0 0 10.392 0" />
							<path d="M18 15.75h-2a2.25 2.25 0 0 0 0 4.5h2a2.25 2.25 0 0 0 0-4.5Zm14 0h-2a2.25 2.25 0 0 0 0 4.5h2a2.25 2.25 0 0 0 0-4.5Z" />
						</svg>
					</div>
					<p className="orange-swap-text">Happy</p>
				</div>

				<div className="orange-swap-card orange-bottom-card small">
					<div className="orange-swap-icon">
						<svg viewBox="0 0 48 52" fill="none" aria-hidden="true">
							<path d="M32.87 18.07c0-2.808 3.734-3.553 4.725-.925 2.397 6.356 4.144 12.042 4.144 15.116 0 9.797-7.942 17.739-17.74 17.739-9.796 0-17.738-7.942-17.738-17.739 0-3.303 2.016-9.62 4.688-16.544 3.463-8.97 5.194-13.455 7.33-13.696a3.641 3.641 0 0 1 2.04.38c1.907.995 1.907 5.886 1.907 15.67a5.322 5.322 0 0 0 10.643 0Z" />
							<path d="m20.452 50-.932-2.331a12.086 12.086 0 0 1 1.784-12.038 3.453 3.453 0 0 1 5.392 0 12.085 12.085 0 0 1 1.784 12.038l-.932 2.33" />
						</svg>
					</div>
					<p className="orange-swap-text">1240 cal</p>
				</div>
			</div>

			<div className="orange-quote-card">
				<p className="orange-quote-title">Today&apos;s Quote</p>
				<p className="orange-quote-body">
					“The real workout starts when you want to stop.” – Ronnie Coleman
				</p>
			</div>
		</div>
	);
}
