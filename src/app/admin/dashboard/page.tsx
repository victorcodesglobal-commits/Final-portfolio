"use client";
import { useState, useEffect } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { Send, Eye, Edit3 } from "lucide-react";

export default function WritingDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser || currentUser.email !== process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
        router.push("/admin");
      } else {
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleSubmitPost = async () => {
    if (!title || !content) return alert("All fields must be fully populated.");
    setIsSubmitting(true);
    try {
      const cleanSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      await addDoc(collection(db, "articles"), {
        title,
        slug: cleanSlug,
        content,
        author: "Victor Nwaokobia",
        createdAt: serverTimestamp(),
      });
      alert("Article published successfully.");
      setTitle("");
      setContent("");
      router.push("/blog");
    } catch (err) {
      console.error(err);
      alert("Write failure encountered during Firestore ingestion.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-24 font-mono text-sm text-zinc-500">Checking credentials...</div>;
  if (!user) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-6">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Medium Engine Console</h1>
          <p className="text-xs font-mono text-zinc-500 mt-1">Logged in as: {user.email}</p>
        </div>
        <button onClick={handleSubmitPost} disabled={isSubmitting} className="px-4 py-2 bg-emerald-500 text-zinc-950 rounded-lg text-sm font-medium hover:bg-emerald-400 transition-colors flex items-center gap-2 disabled:opacity-40">
          <Send size={16} /> {isSubmitting ? "Syncing..." : "Publish Article"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-250px)]">
        {/* Editor Side */}
        <div className="flex flex-col gap-4 h-full">
          <input type="text" placeholder="Title of your article" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-lg font-bold text-zinc-100 focus:outline-none focus:border-zinc-700" />
          <div className="flex-grow flex flex-col border border-zinc-800 rounded-xl bg-zinc-900/20 overflow-hidden">
            <div className="bg-zinc-900 px-4 py-2 text-xs font-mono text-zinc-400 border-b border-zinc-800 flex items-center gap-2">
              <Edit3 size={12} /> markdown_input.md
            </div>
            <textarea placeholder="Write using Markdown syntax... Use headers (##), bold text (**), or backticks for code block integration." value={content} onChange={(e) => setContent(e.target.value)} className="w-full flex-grow bg-transparent p-4 text-sm text-zinc-300 font-mono focus:outline-none resize-none leading-relaxed" />
          </div>
        </div>

        {/* Live HTML Preview Side */}
        <div className="flex flex-col border border-zinc-800 rounded-xl bg-zinc-900/10 overflow-hidden h-full">
          <div className="bg-zinc-900 px-4 py-2 text-xs font-mono text-zinc-400 border-b border-zinc-800 flex items-center gap-2">
            <Eye size={12} /> active_compiled_view
          </div>
          <div className="p-6 overflow-y-auto flex-grow prose prose-invert max-w-none space-y-4">
            {title ? <h1 className="text-3xl font-black text-zinc-100">{title}</h1> : <p className="text-zinc-600 italic text-sm">Title Preview Area</p>}
            {content ? (
              <ReactMarkdown rehypePlugins={[rehypeRaw]} className="text-zinc-300 space-y-4 text-sm leading-relaxed font-sans">
                {content}
              </ReactMarkdown>
            ) : (
              <p className="text-zinc-600 italic text-sm">Markdown stream output will render here instantly...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}