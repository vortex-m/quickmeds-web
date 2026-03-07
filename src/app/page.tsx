import Link from "next/link";
import { BackgroundLines } from "@/components/ui/background-lines";
import { FocusCards } from "@/components/ui/focus-cards";
import { SmartMorphLogo } from "@/components/shared/SmartMorphLogo";
import { AnimatedStatValue } from "@/components/shared/AnimatedStatValue";
import { OrangeHealthCard } from "@/components/shared/OrangeHealthCard";

const navItems = ["Ranking", "Features", "Articles", "Store"];

const heroHighlights = [
	"Trusted by thousands of users",
	"AI-powered medicine assistant",
	"Fast, secure & easy to use",
];

const stats = [
	{ target: 5, suffix: "K+", label: "Active Developers" },
	{ target: 20, suffix: "K+", label: "Companies Problems" },
	{ target: 95, suffix: "%", label: "Match Success Rate" },
	{ target: 24, suffix: "hrs", label: "Avg Response Time" },
];

const featureCards = [
	{
		title: "AI Chatbot",
		desc: "Medicine info, safer alternatives, interaction checks, reminders, and voice support in Hindi.",
		tag: "Smart Assistant",
		src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
	},
	{
		title: "Reminders",
		desc: "Daily schedules with taken, snooze, skip options and a weekly adherence view.",
		tag: "Daily Routine",
		src: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
	},
	{
		title: "Quick Order",
		desc: "Order medicines in seconds and track delivery with live rider location updates.",
		tag: "Fast Delivery",
		src: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop",
	},
	{
		title: "Nearby Stores",
		desc: "Find pharmacies on map with distance, stock availability, and better comparison.",
		tag: "Store Locator",
		src: "https://images.unsplash.com/photo-1486825586573-7131f7991bdd?q=80&w=1200&auto=format&fit=crop",
	},
	{
		title: "Scan",
		desc: "Barcode and text scanning to identify medicines instantly with dosage and usage insights.",
		tag: "Smart Scan",
		src: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1200&auto=format&fit=crop",
	},
	{
		title: "Prescription",
		desc: "Upload from camera/gallery and let AI read, extract, and organize medicine details.",
		tag: "AI Reading",
		src: "https://images.unsplash.com/photo-1631217868264-e6f2988b0f6a?q=80&w=1200&auto=format&fit=crop",
	},
];

const faqs = [
	{
		question: "Is Quickmedi free to use?",
		answer:
			"Yes. Core features are free, with optional premium tools for advanced healthcare workflows.",
	},
	{
		question: "Can Quickmedi remind me to take medicines?",
		answer:
			"Yes, you can set medicine reminders and receive alerts to stay consistent with treatment.",
	},
	{
		question: "Does Quickmedi check medicine interactions?",
		answer:
			"Quickmedi AI checks common interactions and suggests safer alternatives whenever possible.",
	},
	{
		question: "Can I upload prescriptions from my phone?",
		answer:
			"Yes. Upload from camera or gallery and Quickmedi organizes your medicines automatically.",
	},
];

export default function Home() {
	return (
		<BackgroundLines className="quickmedi-bg">
		<main className="quickmedi-page">
			<header className="navbar fade-up">
				<div className="brand-wrap">
					<span className="brand-icon">Q</span>
					<span className="brand-text">Quickmedi</span>
				</div>

				<nav className="menu-wrap" aria-label="Top menu">
					{navItems.map((item) => (
						<a href="#" key={item}>
							{item}
						</a>
					))}
				</nav>

				<div className="nav-actions">
					<Link href="/login" className="btn-secondary">
						Login
					</Link>
					<Link href="/login" className="btn-primary cta-animated-button">
						<svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
						</svg>
						<span className="text">Start Now</span>
						<span className="circle" aria-hidden="true" />
						<svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
						</svg>
					</Link>
				</div>
			</header>

			<section className="hero-grid fade-up" style={{ animationDelay: "0.08s" }}>
				<div className="hero-copy-wrap">
					<p className="eyebrow">Smart Healthcare Platform</p>
					<h1>
						Quickmedi   <span><br /><SmartMorphLogo /></span>
						<br />
						at your fingertips
					</h1>
					<p className="hero-subtext">
						Quickmedi helps you manage medicines, track prescriptions, and find
						nearby pharmacies in one intelligent platform.
					</p>
					<ul className="hero-list">
						{heroHighlights.map((point) => (
							<li key={point}>{point}</li>
						))}
					</ul>
					<div className="hero-actions">
						<Link href="/login" className="btn-primary hero-btn cta-animated-button">
							<svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
							</svg>
							<span className="text">Start Now</span>
							<span className="circle" aria-hidden="true" />
							<svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
								<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
							</svg>
						</Link>
						<button className="btn-secondary hero-btn" type="button">
							View Features
						</button>
					</div>
				</div>

				<aside className="hero-panel-card">
					<OrangeHealthCard />
				</aside>
			</section>

			<section className="stats-section fade-up" style={{ animationDelay: "0.14s" }}>
				{stats.map((item) => (
					<article className="stat-card" key={item.label}>
						<h2>
							<AnimatedStatValue target={item.target} suffix={item.suffix} />
						</h2>
						<p>{item.label}</p>
					</article>
				))}
			</section>

			<section className="section-head fade-up" style={{ animationDelay: "0.18s" }}>
				<div className="text-inset">
					<h3>Why people choose Quickmedi</h3>
					<p>
						Quickmedi simplifies medicine management and healthcare support through
						clear tools, reliable workflows, and AI-first guidance.
					</p>
				</div>
			</section>

			<section className="cards-grid">
				<FocusCards cards={featureCards} />
			</section>

			<section className="faq-section fade-up" style={{ animationDelay: "0.28s" }}>
				<div className="text-inset">
					<h3>Frequently Asked Questions</h3>
					<p className="faq-subtext">
						Everything you need to know before getting started with Quickmedi.
					</p>
				</div>
				<div className="faq-list">
					{faqs.map((faq) => (
						<article className="faq-item" key={faq.question}>
							<h4>{faq.question}</h4>
							<p>{faq.answer}</p>
						</article>
					))}
				</div>
			</section>

			<section className="final-cta fade-up" style={{ animationDelay: "0.32s" }}>
				<div className="text-inset">
					<h3>Welcome! Your health, medicines, and safety — all in one place.</h3>
					<p>
						Take control of your healthcare with smart reminders, AI guidance, and
						instant access to nearby pharmacies.
					</p>
					<Link href="/login" className="btn-primary cta-animated-button">
						<svg viewBox="0 0 24 24" className="arr-2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
						</svg>
						<span className="text">Start Now</span>
						<span className="circle" aria-hidden="true" />
						<svg viewBox="0 0 24 24" className="arr-1" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
							<path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
						</svg>
					</Link>
				</div>
			</section>

			<footer className="site-footer fade-up" style={{ animationDelay: "0.36s" }}>
				<div className="footer-col">
					<h5>About</h5>
					<p>
						Quickmedi is a smart healthcare platform for medicine guidance,
						reminders, and pharmacy support.
					</p>
				</div>
				<div className="footer-col">
					<h5>Contact</h5>
					<a href="#">support@quickmedi.app</a>
					<a href="#">+91 90000 00000</a>
				</div>
				<div className="footer-col">
					<h5>Privacy</h5>
					<a href="#">Privacy Policy</a>
					<a href="#">Terms & Conditions</a>
				</div>
				<div className="footer-col">
					<h5>Newsletter</h5>
					<p>Get product updates and healthcare tips every week.</p>
					<div className="footer-newsletter">
						<input type="email" placeholder="Enter your email" />
						<button className="btn-secondary" type="button">
							Subscribe
						</button>
					</div>
				</div>
			</footer>
		</main>
		</BackgroundLines>
	);
}
