"use client";

import { useState } from "react";
import { LandingHero } from "@/components/LandingHero";
import { TestimonialEditor } from "@/components/TestimonialEditor";
import { TestimonialPreview } from "@/components/TestimonialPreview";
import { Copy, Check } from "lucide-react";

export default function Home() {
  const [state, setState] = useState({
    name: "Sarah Williams",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    text: "This product completely transformed how we work. The intuitive interface and powerful features made it an instant hit with our team. Highly recommended!",
    theme: "dark" as "light" | "dark",
  });

  const [copied, setCopied] = useState(false);

  const handleChange = (key: string, value: any) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    const html = `
<!-- TrustWall Testimonial Widget -->
<div style="font-family: system-ui, -apple-system, sans-serif; max-width: 400px; padding: 2rem; border-radius: 1rem; ${state.theme === "dark"
        ? "background-color: #0f172a; color: white; border: 1px solid rgba(255,255,255,0.1);"
        : "background-color: white; color: #0f172a; border: 1px solid rgba(0,0,0,0.1); box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);"
      }">
  <div style="display: flex; gap: 4px; margin-bottom: 1rem; color: #facc15;">
    ${"★".repeat(state.rating)}${"☆".repeat(5 - state.rating)}
  </div>
  <p style="font-size: 1.125rem; line-height: 1.75; margin-bottom: 1.5rem; ${state.theme === "dark" ? "color: #e2e8f0;" : "color: #334155;"
      }">
    "${state.text}"
  </p>
  <div style="display: flex; align-items: center; gap: 1rem; border-top: 1px solid ${state.theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"
      }; padding-top: 1.5rem;">
    <img src="${state.avatar}" alt="${state.name}" style="width: 3rem; height: 3rem; border-radius: 9999px; object-fit: cover;" />
    <div>
      <div style="font-weight: 600;">${state.name}</div>
      <div style="font-size: 0.875rem; ${state.theme === "dark" ? "color: #94a3b8;" : "color: #64748b;"
      }">Verified Customer</div>
    </div>
  </div>
</div>
`;
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#020617] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] relative">
      <div className="container mx-auto px-4 py-12">
        <LandingHero />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Panel: Editor */}
          <div className="flex flex-col gap-6">
            <TestimonialEditor
              state={state}
              onChange={handleChange}
              onExport={handleExport}
            />
          </div>

          {/* Right Panel: Preview */}
          <div className="sticky top-8 flex min-h-[500px] flex-col justify-center rounded-2xl bg-grid-white/[0.02] border border-white/[0.05]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none" />
            <TestimonialPreview
              name={state.name}
              avatar={state.avatar}
              rating={state.rating}
              text={state.text}
              theme={state.theme}
            />
            <div className="absolute -bottom-6 left-0 right-0 text-center text-sm text-slate-500">
              Live Preview
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <div
        className={`fixed bottom-4 right-4 z-50 transform transition-all duration-300 ${copied ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
      >
        <div className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 font-medium text-white shadow-lg">
          <Check className="h-5 w-5" />
          HTML Copied to Clipboard!
        </div>
      </div>
    </main>
  );
}
