import ProjectCard from "./components/ProjectCard";
import { ArrowUpRight, Terminal, Cpu, Award } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24 space-y-24">
      {/* Hero Section */}
      <section className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-mono text-emerald-400">
          <Terminal size={14} /> Ready for Production
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
          Hey, I&apos;m <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Victor Nwaokobia</span>.
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 leading-relaxed">
          I build high-performance, beautiful full-stack applications. Backed by relentless curiosity, my code architecture is built with scale and pixel-perfect functionality in mind. I don&apos;t just construct templates—I shape unique digital systems.
        </p>
        <div className="flex gap-4 pt-2">
          <a href="#projects" className="px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-all flex items-center gap-2">
            View My Work
          </a>
          <Link href="/blog" className="px-5 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/20 text-zinc-300 font-medium text-sm hover:bg-zinc-900/60 transition-all flex items-center gap-2">
            Read My Articles <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Narrative Strengths Box */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 border-y border-zinc-800 py-12">
        <div className="flex gap-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 h-fit text-emerald-400"><Cpu size={24} /></div>
          <div>
            <h4 className="text-base font-bold text-zinc-200 mb-1">Rapid Growth Mindset</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">My acceleration vector as a developer is steep. I dive deeply into advanced execution models like server-driven architectures, isolated state patterns, and complex API logic without hesitation.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="p-3 rounded-lg bg-cyan-500/10 h-fit text-cyan-400"><Award size={24} /></div>
          <div>
            <h4 className="text-base font-bold text-zinc-200 mb-1">Unwavering Confidence</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">I take full ownership of production pipelines. If a system fails, I systematically debug it to root-cause mechanics. I don&apos;t deploy half-baked UI components.</p>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section id="projects" className="space-y-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Featured Engineering Systems</h2>
          <p className="text-sm text-zinc-400 mt-1">Production deployments built for efficiency, complete with full code review transparency.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProjectCard 
            title="E-Commerce API Layer"
            description="High-frequency Next.js transaction system with inventory mutations and real-time state synching hooks."
            tags={["Next.js", "TypeScript", "Tailwind"]}
            githubUrl="https://github.com/yourusername/project-one"
            demoUrl="https://demo.example.com"
            imagePlaceholderColor="from-emerald-950 via-zinc-900 to-zinc-950 text-emerald-400 border border-emerald-500/10"
          />
          <ProjectCard 
            title="Distributed Asset Hub"
            description="Cloud storage pipeline featuring reactive database streaming metrics and strict access policy controls."
            tags={["React", "Firebase", "Firestore"]}
            githubUrl="https://github.com/yourusername/project-two"
            demoUrl="https://demo.example.com"
            imagePlaceholderColor="from-cyan-950 via-zinc-900 to-zinc-950 text-cyan-400 border border-cyan-500/10"
          />
          <ProjectCard 
            title="Real-time Event Nexus"
            description="Websocket telemetry deck managing live user traffic spikes with atomic document overrides."
            tags={["Next.js", "Node.js", "Tailwind"]}
            githubUrl="https://github.com/yourusername/project-three"
            demoUrl="https://demo.example.com"
            imagePlaceholderColor="from-purple-950 via-zinc-900 to-zinc-950 text-purple-400 border border-purple-500/10"
          />
        </div>
      </section>
    </div>
  );
}