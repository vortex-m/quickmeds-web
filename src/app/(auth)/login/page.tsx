import Link from "next/link";

export default function Page() {
	return (
		<main className="min-h-screen bg-[#050505] text-[#f8f6f3]">
			<div className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
				<div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#2b2b2b] bg-[#0f0f0f] shadow-[0_24px_45px_rgba(0,0,0,0.55)] md:grid-cols-2">
					<section className="hidden flex-col justify-between bg-[linear-gradient(160deg,#ff7a1a_0%,#ff9d42_100%)] p-8 text-white md:flex">
						<div>
							<p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Quickmedi</p>
							<h1 className="mt-6 text-4xl font-extrabold leading-tight">Welcome back.</h1>
							<p className="mt-4 max-w-xs text-base text-white/90">
								Login to continue tracking medicines, prescriptions, and smart reminders.
							</p>
						</div>
						<p className="text-sm font-medium text-white/85">Your health, your control.</p>
					</section>

					<section className="p-6 sm:p-8 md:p-10">
						<div className="mx-auto w-full max-w-md">
							<h2 className="text-3xl font-extrabold tracking-tight">Login</h2>
							<p className="mt-2 text-sm text-[#a8a8a8]">Enter your details to access your dashboard.</p>

							<form className="mt-7 space-y-4">
								<div className="space-y-2">
									<label htmlFor="email" className="text-sm font-semibold text-[#d8d8d8]">
										Email
									</label>
									<input
										id="email"
										type="email"
										required
										placeholder="you@example.com"
										className="h-12 w-full rounded-2xl border border-[#2b2b2b] bg-[#090909] px-4 text-sm outline-none transition focus:border-[#ff7a1a]"
									/>
								</div>

								<div className="space-y-2">
									<label htmlFor="password" className="text-sm font-semibold text-[#d8d8d8]">
										Password
									</label>
									<input
										id="password"
										type="password"
										required
										placeholder="••••••••"
										className="h-12 w-full rounded-2xl border border-[#2b2b2b] bg-[#090909] px-4 text-sm outline-none transition focus:border-[#ff7a1a]"
									/>
								</div>

								<div className="flex items-center justify-between text-sm">
									<label className="inline-flex items-center gap-2 text-[#a8a8a8]">
										<input type="checkbox" className="size-4 rounded border-[#2b2b2b] accent-[#ff7a1a]" />
										Remember me
									</label>
									<Link href="#" className="font-semibold text-[#ff9d42] hover:text-[#ff7a1a]">
										Forgot password?
									</Link>
								</div>

								<button
									type="submit"
									className="h-12 w-full rounded-2xl bg-[linear-gradient(135deg,#ff7a1a,#ff9d42)] text-sm font-bold text-white transition hover:translate-y-[-1px] hover:opacity-95"
								>
									Login
								</button>
							</form>

							<p className="mt-6 text-center text-sm text-[#a8a8a8]">
								Don&apos;t have an account?{" "}
								<Link href="/register" className="font-semibold text-[#ff9d42] hover:text-[#ff7a1a]">
									Create one
								</Link>
							</p>
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
