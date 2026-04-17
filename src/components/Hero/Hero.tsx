import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-slate-950 text-white">
            {/* Premium background */}
            <div className="pointer-events-none absolute inset-0">
                {/* top gradient blob */}
                <div
                    className="
            absolute left-1/2 -translate-x-1/2
            -top-28 sm:-top-36 lg:-top-44
            h-[420px] sm:h-[520px] lg:h-[620px]
            w-[min(980px,100vw)]
            bg-linear-to-r from-blue-600/20 via-violet-600/20 to-purple-600/20
            blur-3xl
          "
                />

                {/* left circle */}
                <div
                    className="
            absolute -left-28 sm:-left-36 lg:-left-40
            -bottom-40 sm:-bottom-48 lg:-bottom-56
            h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]
            rounded-full bg-blue-500/10 blur-3xl
          "
                />

                {/* right circle */}
                <div
                    className="
            absolute -right-28 sm:-right-36 lg:-right-40
            -bottom-40 sm:-bottom-48 lg:-bottom-56
            h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]
            rounded-full bg-violet-500/10 blur-3xl
          "
                />
            </div>

            {/* ✅ fills viewport minus navbar */}
            <div className="container mx-auto px-4 sm:px-6 min-h-[calc(100vh-72px)] grid place-items-center py-10 relative">
                <div className="mx-auto max-w-4xl text-center space-y-6 sm:space-y-8">
                    {/* badge */}
                    <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5 text-xs sm:text-sm text-slate-300 shadow-sm">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                        Weekly deals • New arrivals • Fast delivery
                    </div>

                    {/* heading */}
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                        Discover premium products with{" "}
                        <span className="bg-linear-to-r from-blue-400 via-violet-400 to-purple-500 bg-clip-text text-transparent">
                            NovaMart
                        </span>
                    </h1>

                    {/* description */}
                    <p className="mx-auto max-w-2xl text-sm sm:text-lg text-slate-400">
                        Shop smarter with curated tech, fashion, and lifestyle picks. Secure checkout, fast shipping,
                        and trusted support — all in one place.
                    </p>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
                        <Link
                            href="/products"
                            className="inline-flex w-full sm:w-auto items-center justify-center rounded-2xl bg-linear-to-r from-blue-600 to-violet-600 px-8 py-3 text-sm font-semibold
              shadow-lg transition hover:from-blue-500 hover:to-violet-500 hover:shadow-[0_14px_40px_rgba(99,102,241,0.35)] active:scale-[0.98]"
                        >
                            Shop Now
                        </Link>

                        <Link
                            href="/categories"
                            className="inline-flex w-full sm:w-auto items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50 px-8 py-3 text-sm font-semibold
              text-slate-200 transition hover:bg-slate-800/60 active:scale-[0.98]"
                        >
                            Browse Categories
                        </Link>
                    </div>

                    {/* trust strip */}
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 pt-2 sm:pt-4 text-xs sm:text-sm text-slate-400">
                        <span className="rounded-full border border-slate-800 bg-slate-900/30 px-4 py-1.5">🚚 Free Shipping</span>
                        <span className="rounded-full border border-slate-800 bg-slate-900/30 px-4 py-1.5">🔒 Secure Checkout</span>
                        <span className="rounded-full border border-slate-800 bg-slate-900/30 px-4 py-1.5">⭐ 24/7 Support</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
