import { Truck, ShieldCheck, RefreshCcw } from "lucide-react";

export default function ServicesStrip() {
    const items = [
        { t: "Fast delivery", d: "Quick shipping with reliable couriers.", Icon: Truck },
        { t: "Secure checkout", d: "Protected payments and trusted methods.", Icon: ShieldCheck },
        { t: "Easy returns", d: "Hassle-free returns on eligible items.", Icon: RefreshCcw },
    ];

    return (
        <section className="relative bg-white ">
            {/* background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div
                    className="
            absolute left-1/2 -translate-x-1/2
            -top-16 sm:-top-24 lg:-top-28
            h-[260px] sm:h-[320px] lg:h-[360px]
            w-[min(900px,92vw)]
            bg-linear-to-r from-blue-200/60 via-violet-200/60 to-purple-200/60
            blur-3xl
          "
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12 relative">
                <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
                    {items.map(({ t, d, Icon }) => (
                        <div
                            key={t}
                            className="
                group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6
                shadow-sm transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl
              "
                        >
                            <div
                                className="
                  pointer-events-none absolute inset-0 opacity-0 transition duration-300
                  group-hover:opacity-100 bg-linear-to-b from-blue-500/10 via-violet-500/10 to-transparent
                "
                            />

                            <div className="relative flex items-start gap-3 sm:gap-4">
                                <div className="grid h-11 w-11 sm:h-12 sm:w-12 place-items-center rounded-2xl bg-zinc-50 border border-zinc-200 shadow-sm shrink-0">
                                    <Icon className="h-5 w-5 text-zinc-800" />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-base sm:text-lg font-extrabold text-zinc-900 leading-snug">
                                        {t}
                                    </div>

                                    <div className="mt-1 text-sm text-zinc-600 leading-relaxed">
                                        {d}
                                    </div>

                                    <div className="mt-4 h-px w-full bg-zinc-200/80" />

                                    <div className="mt-3 text-xs text-zinc-500">
                                        Premium experience • Trusted service
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
