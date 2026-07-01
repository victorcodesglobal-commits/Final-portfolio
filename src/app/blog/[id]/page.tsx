"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { ArrowLeft, User, ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function ArticleView() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchPost = async () => {
      try {
        const docRef = doc(db, "articles", id as string);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setPost(docSnap.data());
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) return <div className="max-w-2xl mx-auto px-6 py-24 font-mono text-sm text-zinc-500">Decompressing text nodes...</div>;

  if (!post) {
    return (
      <div className="max-w-md mx-auto mt-24 px-6 text-center space-y-4">
        <ShieldAlert className="mx-auto text-red-400" size={32} />
        <h3 className="text-lg font-bold">Document Fetch Failure</h3>
        <p className="text-xs text-zinc-500">The requested article node identifier could not be verified in Firestore collections.</p>
        <Link href="/blog" className="text-sm font-mono text-emerald-400 hover:underline">Return to feed</Link>
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto px-6 py-16 space-y-8">
      <button onClick={() => router.push("/blog")} className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-200 transition-colors">
        <ArrowLeft size={14} /> back_to_ledger
      </button>
      
      <div className="space-y-3 border-b border-zinc-800 pb-6">
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-zinc-100">{post.title}</h1>
        <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
          <span className="flex items-center gap-1"><User size={12} /> Written by {post.author}</span>
        </div>
      </div>

      <div className="text-zinc-300 space-y-6 text-base leading-relaxed font-sans">
        <ReactMarkdown rehypePlugins={[rehypeRaw]}>
          {post.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}