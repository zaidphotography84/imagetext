import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-violet-500/20 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm text-slate-400">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
          <div>
            <h3 className="font-semibold text-white mb-2">IMAGETEXT</h3>
            <p className="text-xs text-slate-500">Turn images into creative text prompts — privacy-first.</p>
          </div>

          <div className="flex gap-12">
            <div className="flex flex-col gap-2">
              <Link href="/about" className="hover:text-fuchsia-300 transition">About</Link>
              <Link href="/how-it-works" className="hover:text-fuchsia-300 transition">How It Works</Link>
              <Link href="/gallery" className="hover:text-fuchsia-300 transition">Gallery</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/pricing" className="hover:text-fuchsia-300 transition">Pricing</Link>
              <Link href="/faq" className="hover:text-fuchsia-300 transition">FAQ</Link>
              <Link href="/contact" className="hover:text-fuchsia-300 transition">Contact</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="hover:text-fuchsia-300 transition">Privacy</Link>
              <Link href="/terms" className="hover:text-fuchsia-300 transition">Terms</Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-violet-500/20 text-xs text-slate-600 flex justify-between">
          <p>© {new Date().getFullYear()} IMAGETEXT — All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-fuchsia-300 transition">Twitter</a>
            <a href="#" className="hover:text-fuchsia-300 transition">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
