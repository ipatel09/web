import { Link } from 'react-router-dom';

export default function HeroSection({
  title = 'Premium Agricultural Exports Worldwide',
  subtitle = 'Supplying dehydrated vegetables, spices, seeds and herbs to global markets with uncompromising quality.',
  primaryCta = { label: 'Explore Products', to: '/products' },
  secondaryCta = { label: 'Get a Quote', to: '/contact' },
  showImages = true,
}) {
  return (
    <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px] opacity-20 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500 rounded-full blur-[128px] opacity-10 -translate-x-1/4 translate-y-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="lg:flex lg:items-center lg:gap-16">
          {/* Text content */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs font-medium text-emerald-100 tracking-wide uppercase">Trusted Exporter Since 2010</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              {title}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-emerald-50/70 leading-relaxed max-w-xl">
              {subtitle}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to={primaryCta.to}
                className="inline-flex items-center justify-center w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold px-8 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-base gap-2 group"
              >
                {primaryCta.label}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to={secondaryCta.to}
                className="inline-flex items-center justify-center w-full sm:w-auto border-2 border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-200 text-base"
              >
                {secondaryCta.label}
              </Link>
            </div>

            {/* Trust bar */}
            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-emerald-100/60">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                HACCP Certified
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                ISO 22000
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Export to 30+ Countries
              </span>
            </div>
          </div>

          {/* Image showcase */}
          {showImages && (
            <div className="hidden lg:block lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                {/* Main tall image */}
                <div className="row-span-2 rounded-2xl bg-gradient-to-b from-emerald-800/60 to-emerald-900/60 border border-white/10 backdrop-blur-sm flex items-center justify-center min-h-[400px] overflow-hidden group cursor-pointer">
                  <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto rounded-2xl bg-amber-100/80 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <svg className="w-12 h-12 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-white/70 text-sm font-medium">Feature Product</p>
                    <p className="text-white/40 text-xs mt-1">Dehydrated Vegetables</p>
                  </div>
                </div>
                {/* Top right */}
                <div className="rounded-2xl bg-gradient-to-br from-amber-800/40 to-orange-900/40 border border-white/10 backdrop-blur-sm flex items-center justify-center min-h-[190px] overflow-hidden group cursor-pointer">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto rounded-xl bg-red-100/80 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                      <svg className="w-8 h-8 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <p className="text-white/60 text-xs font-medium">Spices</p>
                  </div>
                </div>
                {/* Bottom right */}
                <div className="rounded-2xl bg-gradient-to-br from-green-800/40 to-teal-900/40 border border-white/10 backdrop-blur-sm flex items-center justify-center min-h-[190px] overflow-hidden group cursor-pointer">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 mx-auto rounded-xl bg-green-100/80 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                      <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </div>
                    <p className="text-white/60 text-xs font-medium">Seeds & Herbs</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
