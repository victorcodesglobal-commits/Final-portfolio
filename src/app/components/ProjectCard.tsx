import { ExternalLink } from "lucide-react";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  imagePlaceholderColor: string;
}

export default function ProjectCard({ title, description, tags, githubUrl, demoUrl, imagePlaceholderColor }: ProjectProps) {
  return (
    <div className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all duration-300">
      {/* Decorative Mock Screenshot Canvas */}
      <div className={`w-full h-48 rounded-lg mb-5 flex items-center justify-center font-mono text-xs text-zinc-400 font-bold ${imagePlaceholderColor} relative overflow-hidden bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity`}>
        [ Screenshot Mockup: {title} ]
      </div>
      <h3 className="text-xl font-bold text-zinc-100 mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-300">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4 border-t border-zinc-800/60 pt-4">
        <a href={githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-emerald-400 transition-colors">
          {/* Inline GitHub SVG */}
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          Codebase
        </a>
        <a href={demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-cyan-400 transition-colors">
          <ExternalLink size={16} /> Live App
        </a>
      </div>
    </div>
  );
}
