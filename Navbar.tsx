"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full backdrop-blur-md bg-charcoal/80 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-sans font-bold tracking-tight text-white">
          Survet<span className="text-indigo">.</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/70">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#portfolio" className="hover:text-white transition-colors">Case Studies</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </div>
        
        <div className="flex items-center gap-4">
          {session ? (
            <>
              <Link href="/dashboard" className="text-white text-sm hover:text-indigo transition-colors font-medium">
                Dashboard
              </Link>
              <button 
                onClick={() => signOut()}
                className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
              >
                Log out
              </button>
            </>
          ) : (
            <Link href="/login" className="bg-white/10 hover:bg-indigo text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105">
              Log in
            </Link>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
