import { Link } from 'react-router-dom';

export default function HeroSection({
  title = 'Nature\'s Finest — Delivered to the World',
  subtitle = 'We export premium dehydrated onion and garlic products crafted for the world\'s most discerning food manufacturers and importers.',
  primaryCta = { label: 'Discover Our Products', to: '/products' },
  secondaryCta = { label: 'Request a Quote', to: '/contact' },
}) {
  return (
    <div className="relative">
      <section className="relative bg-green-950 overflow-hidden">
        {/* Dot-grid texture */}
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />

        {/* Ambient glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600 rounded-full blur-[160px] opacity-15 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500 rounded-full blur-[140px] opacity-10 -translate-x-1/4 translate-y-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="lg:flex lg:items-center lg:gap-16">

            {/* Left: Text */}
            <div className="lg:w-[55%]">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-green-200 tracking-widest uppercase">Premium Agricultural Exporter</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                {title}
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-green-100/70 leading-relaxed max-w-xl">
                {subtitle}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link to={primaryCta.to}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:shadow-xl text-base group">
                  {primaryCta.label}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link to={secondaryCta.to}
                  className="inline-flex items-center justify-center w-full sm:w-auto border border-white/25 hover:border-white/50 hover:bg-white/5 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base">
                  {secondaryCta.label}
                </Link>
              </div>

              {/* Certifications row */}
              <div className="mt-12 flex flex-wrap items-center gap-5 text-sm text-green-200/60">
                {['HACCP Certified', 'ISO 22000', 'Premium Quality'].map((cert) => (
                  <span key={cert} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Stats cards */}
            <div className="hidden lg:block lg:w-[45%]">
              <div className="grid grid-cols-2 gap-4">
                {/* Large stat */}
                <div className="col-span-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-display font-bold text-white">Global Exports</div>
                    <div className="text-sm text-green-200/60 mt-0.5">Dehydrated Onion &amp; Garlic</div>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-5 text-center">
                  <div className="text-3xl font-display font-bold text-amber-400">2</div>
                  <div className="text-xs text-green-200/60 mt-1">Export Categories</div>
                </div>

                {/* Stat 3 */}
                <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-5 text-center">
                  <div className="text-3xl font-display font-bold text-green-400">50+</div>
                  <div className="text-xs text-green-200/60 mt-1">Happy Clients</div>
                </div>

                {/* Stat 4 */}
                <div className="col-span-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="text-sm text-amber-200/80 font-medium">HACCP · ISO 22000 · Food Grade Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
            className="w-full h-10 sm:h-14 fill-white block">
            <path d="M0,32 C240,56 480,0 720,32 C960,56 1200,0 1440,32 L1440,56 L0,56 Z" />
          </svg>
        </div>
      </section>
    </div>
  );
}
