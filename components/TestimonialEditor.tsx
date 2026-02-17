import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Moon, Sun } from "lucide-react";

interface TestimonialEditorProps {
    state: {
        name: string;
        avatar: string;
        rating: number;
        text: string;
        theme: "light" | "dark";
    };
    onChange: (key: string, value: any) => void;
    onExport: () => void;
}

export function TestimonialEditor({ state, onChange, onExport }: TestimonialEditorProps) {
    return (
        <Card className=" border-slate-800 bg-slate-900/50 backdrop-blur-xl">
            <CardHeader>
                <CardTitle className="text-white">Edit Testimonial</CardTitle>
                <CardDescription className="text-slate-400">
                    Customize the content and look of your widget.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Name Input */}
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">Client Name</Label>
                    <Input
                        id="name"
                        placeholder="e.g. Sarah Williams"
                        value={state.name}
                        onChange={(e) => onChange("name", e.target.value)}
                        className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500"
                    />
                </div>

                {/* Avatar Input */}
                <div className="space-y-2">
                    <Label htmlFor="avatar" className="text-slate-300">Avatar URL</Label>
                    <Input
                        id="avatar"
                        placeholder="https://..."
                        value={state.avatar}
                        onChange={(e) => onChange("avatar", e.target.value)}
                        className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500"
                    />
                </div>

                {/* Rating Input */}
                <div className="space-y-2">
                    <Label className="text-slate-300">Rating (1-5)</Label>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                            <button
                                key={num}
                                onClick={() => onChange("rating", num)}
                                className={`h-10 w-10 rounded-lg border font-bold transition-all ${state.rating >= num
                                        ? "border-yellow-500 bg-yellow-500/10 text-yellow-500"
                                        : "border-slate-700 bg-slate-900 text-slate-500 hover:border-slate-600"
                                    }`}
                            >
                                {num}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Review Text Area */}
                <div className="space-y-2">
                    <Label htmlFor="text" className="text-slate-300">Review Text</Label>
                    <textarea
                        id="text"
                        rows={4}
                        placeholder="Write the testimonial text here..."
                        value={state.text}
                        onChange={(e) => onChange("text", e.target.value)}
                        className="flex w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                </div>

                {/* Theme Toggle */}
                <div className="space-y-2">
                    <Label className="text-slate-300">Card Theme</Label>
                    <div className="flex gap-2 rounded-lg bg-slate-950 p-1 border border-slate-800">
                        <button
                            onClick={() => onChange("theme", "light")}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm transition-all ${state.theme === "light"
                                    ? "bg-indigo-600 text-white shadow-lg"
                                    : "text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            <Sun size={16} /> Light
                        </button>
                        <button
                            onClick={() => onChange("theme", "dark")}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-md py-2 text-sm transition-all ${state.theme === "dark"
                                    ? "bg-indigo-600 text-white shadow-lg"
                                    : "text-slate-500 hover:text-slate-300"
                                }`}
                        >
                            <Moon size={16} /> Dark
                        </button>
                    </div>
                </div>

                <div className="pt-4">
                    <Button
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-medium shadow-indigo-500/20 shadow-lg"
                        onClick={onExport}
                    >
                        <Copy className="mr-2 h-5 w-5" />
                        Copy HTML & CSS
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
