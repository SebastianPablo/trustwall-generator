import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialPreviewProps {
    name: string;
    avatar: string;
    rating: number;
    text: string;
    theme: "light" | "dark";
}

export function TestimonialPreview({
    name,
    avatar,
    rating,
    text,
    theme,
}: TestimonialPreviewProps) {
    const isDark = theme === "dark";

    return (
        <div className="flex h-full w-full items-center justify-center p-8 bg-slate-900/50 rounded-xl border border-slate-800/50 backdrop-blur-sm">
            <div
                className={cn(
                    "relative w-full max-w-md rounded-2xl p-8 shadow-2xl transition-all duration-300",
                    isDark
                        ? "bg-[#0f172a] text-white border border-slate-700/50 shadow-indigo-500/10"
                        : "bg-white text-slate-900 border border-slate-200 shadow-xl"
                )}
            >
                {/* Decorative Quote Icon */}
                <div className="absolute -top-4 -left-4">
                    <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full shadow-lg",
                        isDark ? "bg-indigo-600 text-white" : "bg-indigo-600 text-white"
                    )}>
                        <Quote size={16} fill="currentColor" />
                    </div>
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                            key={star}
                            size={18}
                            className={cn(
                                star <= rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : isDark
                                        ? "text-slate-600"
                                        : "text-slate-300"
                            )}
                        />
                    ))}
                </div>

                {/* Review Text */}
                <p
                    className={cn(
                        "text-lg font-medium leading-relaxed",
                        isDark ? "text-slate-200" : "text-slate-700"
                    )}
                >
                    "{text || "Your review text will appear here..."}"
                </p>

                {/* User Info */}
                <div className="mt-6 flex items-center gap-4 border-t pt-6"
                    style={{ borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}>
                    <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-indigo-500/20">
                        {avatar ? (
                            <img
                                src={avatar}
                                alt={name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div
                                className={cn(
                                    "flex h-full w-full items-center justify-center text-sm font-bold uppercase",
                                    isDark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
                                )}
                            >
                                {name ? name.slice(0, 2) : "??"}
                            </div>
                        )}
                    </div>
                    <div>
                        <h4
                            className={cn(
                                "font-semibold",
                                isDark ? "text-white" : "text-slate-900"
                            )}
                        >
                            {name || "Customer Name"}
                        </h4>
                        <p
                            className={cn(
                                "text-sm",
                                isDark ? "text-slate-400" : "text-slate-500"
                            )}
                        >
                            Verified Customer
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
