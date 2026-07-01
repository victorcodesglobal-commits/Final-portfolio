"use client";
import { useState, useEffect } from "react";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/navigation";
import { LogIn, LogOut, LayoutDashboard, ShieldAlert } from "lucide-react";

export default function AdminPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (email !== process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      setError("Unauthorized Account Access Pattern Denied.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
   } catch (error) {
      console.log("THE REAL FIREBASE ERROR:", error);
      setError("Invalid Administrative Credentials.");
    }
  };

  if (loading) return <div className="text-center py-24 font-mono text-sm text-zinc-500">Scanning Auth Token Matrix...</div>;

  return (
    <div className="max-w-md mx-auto mt-24 px-6">
      {user ? (
        <div className="border border-zinc-800 bg-zinc-900/30 rounded-xl p-8 space-y-6 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold">Admin Verified</h2>
            <p className="text-xs font-mono text-zinc-500 mt-1">{user.email}</p>
          </div>
          <div className="flex flex-col gap-3">
            <button onClick={() => router.push("/admin/dashboard")} className="w-full py-2.5 rounded-lg bg-emerald-500 text-zinc-950 font-medium text-sm hover:bg-emerald-400 transition-colors">
              Enter Writing Dashboard
            </button>
            <button onClick={() => signOut(auth)} className="w-full py-2.5 rounded-lg border border-zinc-800 text-zinc-400 font-medium text-sm hover:bg-zinc-900 transition-colors flex items-center justify-center gap-2">
              <LogOut size={16} /> Disconnect App
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="border border-zinc-800 bg-zinc-900/10 rounded-xl p-8 space-y-5">
          <h2 className="text-xl font-black tracking-tight">Admin System Lock</h2>
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-md flex items-center gap-2 font-mono">
              <ShieldAlert size={16} /> {error}
            </div>
          )}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-zinc-400">Secure Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-zinc-400">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-zinc-100 text-zinc-950 text-sm font-medium rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
            <LogIn size={16} /> Decrypt Console
          </button>
        </form>
      )}
    </div>
  );
}