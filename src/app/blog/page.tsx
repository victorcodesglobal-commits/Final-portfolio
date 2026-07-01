"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function BlogRoll() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(data);
      } catch (err) {
        console.error("Error reading database timeline stream: ", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="max-w-3xl mx-auto px-6 py-24 font-mono text-sm text-zinc-500">Parsing ledger streams...</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-10">
      <div>
        <h1 className="text-4xl font-black tracking-tight">The Digital Ledger</h1>
        <p className="text-zinc-400 text-sm mt-2">Articles detailing web systems, rapid learning curves, and architectural engineering.</p>
      </div>

      <div className="space-y-6 border-t border-zinc-800/60 pt-8">
        {posts.length === 0 ? (
          <p className="text-zinc-500 font-mono text-sm italic">No entries published yet. Access the admin panel to add content.</p>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="group p-6 rounded-xl border border-zinc-900 bg-zinc-900/10 hover:bg-zinc-900/30 hover:border-zinc-800 transition-all duration-200">
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 mb-3">
                <span className="flex items-center gap-1"><Calendar size={12} /> Recent Entry</span>
                <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
              </div>
              <h2 className="text-xl font-bold text-zinc-200 group-hover:text-emerald-400 transition-colors mb-2">{post.title}</h2>
              <Link href={`/blog/${post.id}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 group-hover:text-zinc-200 transition-colors mt-2">
                Open Full Article <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}