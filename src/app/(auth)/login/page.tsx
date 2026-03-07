import Link from "next/link";

export default function Page() {
	return (
		<main className="min-h-screen bg-[#050505] text-[#f8f6f3]">
			<div className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
				<div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#2b2b2b] bg-[#0f0f0f] shadow-[0_24px_45px_rgba(0,0,0,0.55)] md:grid-cols-2">
					<section className="hidden flex-col justify-between bg-[linear-gradient(160deg,#ff7a1a_0%,#ff9d42_100%)] p-8 text-white md:flex">
						<div>
							<p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">Quickmedi</p>
							<h1 className="mt-6 text-4xl font-extrabold leading-tight">Welcome back.</h1>
							<p className="mt-4 max-w-xs text-base text-white/90">
								Sign in to continue medicine tracking, reminders, interaction checks, and safer healthcare guidance.
							</p>
						</div>
						<p className="text-sm font-medium text-white/85">Your health, your control.</p>
					</section>

					<section className="p-6 sm:p-8 md:p-10">
						<div className="mx-auto w-full max-w-md rounded-3xl border border-[#2b2b2b] bg-[#141414] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:p-7">
							<h2 className="text-3xl font-extrabold tracking-tight text-[#f8f6f3]">Login</h2>
							<p className="mt-2 text-sm text-[#a8a8a8]">Enter your account details to continue.</p>

							<form className="mt-6 space-y-3">
								<div className="space-y-1.5">
									<label htmlFor="email" className="text-sm font-semibold text-[#d8d8d8]">
										Email
									</label>
									<div className="flex h-12 items-center gap-3 rounded-xl border border-[#2b2b2b] bg-[#090909] px-3 transition focus-within:border-[#ff7a1a]">
										<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32" fill="currentColor" className="text-[#a8a8a8]">
											<path d="m30.853 13.87a15 15 0 0 0 -29.729 4.082 15.1 15.1 0 0 0 12.876 12.918 15.6 15.6 0 0 0 2.016.13 14.85 14.85 0 0 0 7.715-2.145 1 1 0 1 0 -1.031-1.711 13.007 13.007 0 1 1 5.458-6.529 2.149 2.149 0 0 1 -4.158-.759v-10.856a1 1 0 0 0-2 0v1.726a8 8 0 1 0 .2 10.325 4.135 4.135 0 0 0 7.83.274 15.2 15.2 0 0 0 .823-7.455zm-14.853 8.13a6 6 0 1 1 6-6 6.006 6.006 0 0 1 -6 6z" />
										</svg>
										<input
											id="email"
											type="email"
											required
											placeholder="Enter your Email"
											className="h-full w-full border-0 bg-transparent text-sm outline-none placeholder:text-[#6f6f6f]"
										/>
									</div>
								</div>

								<div className="space-y-1.5">
									<label htmlFor="password" className="text-sm font-semibold text-[#d8d8d8]">
										Password
									</label>
									<div className="flex h-12 items-center gap-3 rounded-xl border border-[#2b2b2b] bg-[#090909] px-3 transition focus-within:border-[#ff7a1a]">
										<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="-64 0 512 512" fill="currentColor" className="text-[#a8a8a8]">
											<path d="m336 512h-288c-26.453125 0-48-21.523438-48-48v-224c0-26.476562 21.546875-48 48-48h288c26.453125 0 48 21.523438 48 48v224c0 26.476562-21.546875 48-48 48zm-288-288c-8.8125 0-16 7.167969-16 16v224c0 8.832031 7.1875 16 16 16h288c8.8125 0 16-7.167969 16-16v-224c0-8.832031-7.1875-16-16-16zm0 0" />
											<path d="m304 224c-8.832031 0-16-7.167969-16-16v-80c0-52.929688-43.070312-96-96-96s-96 43.070312-96 96v80c0 8.832031-7.167969 16-16 16s-16-7.167969-16-16v-80c0-70.59375 57.40625-128 128-128s128 57.40625 128 128v80c0 8.832031-7.167969 16-16 16zm0 0" />
										</svg>
										<input
											id="password"
											type="password"
											required
											placeholder="Enter your Password"
											className="h-full w-full border-0 bg-transparent text-sm outline-none placeholder:text-[#6f6f6f]"
										/>
									</div>
								</div>

								<div className="mt-1 flex items-center justify-between text-sm">
									<label className="inline-flex items-center gap-2 text-[#a8a8a8]">
										<input type="checkbox" className="size-4 rounded border-[#2b2b2b] accent-[#ff7a1a]" />
										Remember me
									</label>
									<Link href="#" className="font-medium text-[#ff9d42] hover:text-[#ff7a1a]">
										Forgot password?
									</Link>
								</div>

								<button
									type="submit"
									className="mt-2 h-12 w-full rounded-xl bg-[linear-gradient(135deg,#ff7a1a,#ff9d42)] text-sm font-bold text-white transition hover:translate-y-[-1px] hover:shadow-[0_10px_22px_rgba(242,92,42,0.32)]"
								>
									Sign In
								</button>
							</form>

							<p className="mt-4 text-center text-sm text-[#a8a8a8]">
								Don&apos;t have an account?{" "}
								<Link href="/register" className="font-semibold text-[#ff9d42] hover:text-[#ff7a1a]">
									Sign Up
								</Link>
							</p>

							<div className="my-4 flex items-center gap-3">
								<div className="h-px flex-1 bg-[#2b2b2b]" />
								<p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#737373]">Or With</p>
								<div className="h-px flex-1 bg-[#2b2b2b]" />
							</div>

							<div className="grid grid-cols-2 gap-3">
								<button type="button" className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#2b2b2b] bg-[#0b0b0b] text-sm font-semibold text-[#ececec] transition hover:border-[#ff7a1a]">
									<svg width="18" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
										<path d="M113.47,309.408L95.648,375.94l-65.139,1.378C11.042,341.211,0,299.9,0,256c0-42.451,10.324-82.483,28.624-117.732h0.014l57.992,10.632l25.404,57.644c-5.317,15.501-8.215,32.141-8.215,49.456C103.821,274.792,107.225,292.797,113.47,309.408z" fill="#FBBB00" />
										<path d="M507.527,208.176C510.467,223.662,512,239.655,512,256c0,18.328-1.927,36.206-5.598,53.451c-12.462,58.683-45.025,109.925-90.134,146.187l-0.014-0.014l-73.044-3.727l-10.338-64.535c29.932-17.554,53.324-45.025,65.646-77.911h-136.89V208.176h138.887L507.527,208.176L507.527,208.176z" fill="#518EF8" />
										<path d="M416.253,455.624l0.014,0.014C372.396,490.901,316.666,512,256,512c-97.491,0-182.252-54.491-225.491-134.681l82.961-67.91c21.619,57.698,77.278,98.771,142.53,98.771c28.047,0,54.323-7.582,76.87-20.818L416.253,455.624z" fill="#28B446" />
										<path d="M419.404,58.936l-82.933,67.896c-23.335-14.586-50.919-23.012-80.471-23.012c-66.729,0-123.429,42.957-143.965,102.724l-83.397-68.276h-0.014C71.23,56.123,157.06,0,256,0C318.115,0,375.068,22.126,419.404,58.936z" fill="#F14336" />
									</svg>
									Google
								</button>
								<button type="button" className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#2b2b2b] bg-[#0b0b0b] text-sm font-semibold text-[#ececec] transition hover:border-[#ff7a1a]">
									<svg viewBox="0 0 22.773 22.773" width="18" height="18" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
										<path d="M15.769,0c0.053,0,0.106,0,0.162,0c0.13,1.606-0.483,2.806-1.228,3.675c-0.731,0.863-1.732,1.7-3.351,1.573 c-0.108-1.583,0.506-2.694,1.25-3.561C13.292,0.879,14.557,0.16,15.769,0z" />
										<path d="M20.67,16.716c0,0.016,0,0.03,0,0.045c-0.455,1.378-1.104,2.559-1.896,3.655c-0.723,0.995-1.609,2.334-3.191,2.334 c-1.367,0-2.275-0.879-3.676-0.903c-1.482-0.024-2.297,0.735-3.652,0.926c-0.155,0-0.31,0-0.462,0 c-0.995-0.144-1.798-0.932-2.383-1.642c-1.725-2.098-3.058-4.808-3.306-8.276c0-0.34,0-0.679,0-1.019 c0.105-2.482,1.311-4.5,2.914-5.478c0.846-0.52,2.009-0.963,3.304-0.765c0.555,0.086,1.122,0.276,1.619,0.464 c0.471,0.181,1.06,0.502,1.618,0.485c0.378-0.011,0.754-0.208,1.135-0.347c1.116-0.403,2.21-0.865,3.652-0.648 c1.733,0.262,2.963,1.032,3.723,2.22c-1.466,0.933-2.625,2.339-2.427,4.74C17.818,14.688,19.086,15.964,20.67,16.716z" />
									</svg>
									Apple
								</button>
							</div>
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
