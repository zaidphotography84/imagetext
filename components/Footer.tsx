import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t border-cloud-gray bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 text-sm text-pewter">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
          <div className="text-left">
            <h3 className="font-medium text-carbon-dark mb-2 tracking-widest uppercase">IMAGETEXT</h3>
            <p className="text-xs text-graphite">Turn images into creative text prompts — privacy-first.</p>
          </div>

          <div className="flex gap-12">
            <div className="flex flex-col gap-2">
              <Link href="/about" className="hover:text-carbon-dark transition-all duration-300">About</Link>
              <Link href="/how-it-works" className="hover:text-carbon-dark transition-all duration-300">How It Works</Link>
              <Link href="/gallery" className="hover:text-carbon-dark transition-all duration-300">Gallery</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/pricing" className="hover:text-carbon-dark transition-all duration-300">Pricing</Link>
              <Link href="/faq" className="hover:text-carbon-dark transition-all duration-300">FAQ</Link>
              <Link href="/contact" className="hover:text-carbon-dark transition-all duration-300">Contact</Link>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="hover:text-carbon-dark transition-all duration-300">Privacy</Link>
              <Link href="/terms" className="hover:text-carbon-dark transition-all duration-300">Terms</Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-cloud-gray text-xs text-silver-fog flex justify-between">
          <p>© {new Date().getFullYear()} IMAGETEXT — All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-carbon-dark transition-all duration-300">Twitter</a>
            <a href="#" className="hover:text-carbon-dark transition-all duration-300">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
