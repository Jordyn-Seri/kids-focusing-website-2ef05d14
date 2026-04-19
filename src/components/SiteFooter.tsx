import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-driftwood text-white/85">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-8 w-8 rounded-full bg-coral" />
            <span className="font-display text-xl text-white">Kids Focusing</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/70 leading-relaxed">
            Helping children and families find their footing since 1996.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm uppercase tracking-widest mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-coral">Home</Link></li>
            <li><Link to="/about" className="hover:text-coral">About</Link></li>
            <li><Link to="/services" className="hover:text-coral">Services</Link></li>
            <li><Link to="/contact" className="hover:text-coral">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm uppercase tracking-widest mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>135 Grace Street</li>
            <li>Plainview, NY 11803</li>
            <li><a href="tel:5168226212" className="hover:text-coral">516-822-6212</a></li>
            <li><a href="mailto:jmuellerpsyd@gmail.com" className="hover:text-coral">jmuellerpsyd@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-5 text-xs text-white/60 flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 Kids Focusing. All rights reserved.</span>
          <span>Private pay only · Insurance not accepted</span>
        </div>
      </div>
    </footer>
  );
}
