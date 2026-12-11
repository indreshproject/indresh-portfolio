import { Code2, Gauge, Layers, MapPin, Sparkles, Terminal } from "lucide-react";

const KEY_METRICS = [
  {
    value: "4+ Years",
    label: "Frontend Experience",
    accent: "text-[#059669]",
  },
  {
    value: "30+ Projects",
    label: "Shipped to Production",
    accent: "text-[#EA580C]",
  },
  {
    value: "35% Boost",
    label: "Core Web Vitals Gain",
    accent: "text-[#0D9488]",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Framed Developer Workspace Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-gradient-to-br from-[#FFF7ED] via-white to-[#ECFDF5] p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-gray-200/70 pb-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#111827] text-white">
                    <Terminal className="size-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      indresh.config.ts
                    </p>
                    <p className="text-[11px] text-[#4B5563]">
                      Production Architecture
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                  <span className="size-1.5 rounded-full bg-[#059669]" />
                  Available
                </span>
              </div>

              <div className="mt-5 space-y-3 rounded-xl border border-gray-200/70 bg-white/90 p-4 font-mono text-xs leading-relaxed text-[#4B5563] shadow-xs">
                <p>
                  <span className="text-[#EA580C]">const</span>{" "}
                  <span className="font-semibold text-[#111827]">engineer</span>{" "}
                  = {"{"}
                </p>
                <p className="pl-4">
                  role:{" "}
                  <span className="text-[#059669]">
                    &quot;Senior Frontend Engineer&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  stack:{" "}
                  <span className="text-[#0D9488]">
                    [&quot;Next.js&quot;, &quot;React 19&quot;, &quot;TS&quot;,
                    &quot;Neon&quot;]
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  focus:{" "}
                  <span className="text-[#EA580C]">
                    &quot;Speed &amp; Clean UI&quot;
                  </span>
                  ,
                </p>
                <p>{"}"};</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-xs">
                  <Gauge className="size-4 text-[#EA580C]" />
                  <p className="mt-2 text-xs font-semibold text-[#111827]">
                    -40% API Calls
                  </p>
                  <p className="text-[11px] text-[#4B5563]">
                    Normalized caching
                  </p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-xs">
                  <Layers className="size-4 text-[#059669]" />
                  <p className="mt-2 text-xs font-semibold text-[#111827]">
                    WCAG AA UI
                  </p>
                  <p className="text-[11px] text-[#4B5563]">
                    Accessible systems
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between pt-2 text-xs text-[#4B5563]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="size-3.5 text-[#EA580C]" />
                  India &bull; Remote / Hybrid
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#059669]">
                  <Code2 className="size-3.5" />
                  Tech Mahindra
                </span>
              </div>
            </div>
          </div>

          {/* Right: Bio + 3-column Horizontal Stats Row */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
              <Sparkles className="size-3.5" />
              About Me
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Engineering{" "}
              <span className="brand-gradient-text">
                Resilient Interfaces
              </span>{" "}
              That Scale Effortlessly
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
              With over 4 years of hands-on experience at Tech Mahindra and
              product-driven teams, I specialize in turning complex workflows
              into crisp, responsive web applications. My focus spans React 19,
              Next.js App Router, strict TypeScript, and serverless PostgreSQL
              with Neon &amp; Drizzle ORM.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              From eliminating network waterfalls to leading shared design
              systems, I care deeply about measurable performance gains,
              maintainable codebases, and intuitive user journeys.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-100 pt-8 sm:gap-6">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label}>
                  <dd
                    className={`text-2xl font-bold tracking-tight sm:text-3xl ${metric.accent}`}
                  >
                    {metric.value}
                  </dd>
                  <dt className="mt-1 text-xs font-medium text-[#4B5563] sm:text-sm">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
