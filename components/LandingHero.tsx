import { BadgeCheck } from "lucide-react";

export function LandingHero() {
    return (
        <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 mb-6">
                <BadgeCheck className="h-4 w-4 text-indigo-400" />
                <span className="text-sm font-medium text-indigo-300">
                    Trusted by 10,000+ creators
                </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Turn your reviews into <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                    conversion machines.
                </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
                Build a beautiful, high-converting testimonial wall for your website in
                seconds. Copy, paste, and start selling more.
            </p>
        </div>
    );
}
