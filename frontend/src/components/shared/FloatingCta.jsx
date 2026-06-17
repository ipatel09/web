import { useState, useEffect, useRef, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { generateWhatsAppUrl } from '../../utils/helpers';

// ─── Icon SVGs ────────────────────────────────────────────────

function MessageCircleIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
    </svg>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FileTextIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}

function HeadphonesIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h1a2 2 0 012 2v3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H5a2 2 0 00-2 2v3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 15v2.82a4 4 0 004 4h2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 11V6a5 5 0 00-10 0v5" />
    </svg>
  );
}

function XIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

// ─── Button Config ────────────────────────────────────────────

const BUTTONS = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    shortLabel: 'WhatsApp',
    ariaLabel: 'Chat on WhatsApp',
    color: 'bg-green-500 hover:bg-green-600',
    textColor: 'text-white',
    icon: WhatsAppIcon,
    external: true,
  },
  {
    key: 'quote',
    label: 'Request Quote',
    shortLabel: 'Quote',
    ariaLabel: 'Request a quote',
    color: 'bg-amber-500 hover:bg-amber-400',
    textColor: 'text-gray-900',
    icon: FileTextIcon,
    link: '/contact?request=quote',
  },
  {
    key: 'sales',
    label: 'Contact Sales',
    shortLabel: 'Sales',
    ariaLabel: 'Contact sales team',
    color: 'bg-green-800 hover:bg-green-700',
    textColor: 'text-white',
    icon: HeadphonesIcon,
    link: '/contact?request=sales',
  },
];

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 20,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { delay: 0.05 * i, duration: 0.25, ease: 'easeOut' },
  }),
  exit: (i) => ({
    opacity: 0,
    x: 20,
    scale: 0.9,
    transition: { delay: 0.03 * (2 - i), duration: 0.15, ease: 'easeIn' },
  }),
};

// ─── Desktop Button ───────────────────────────────────────────

function DesktopButton({ btn, href, to, Icon }) {
  const sharedClasses = `inline-flex items-center gap-2.5 px-4 py-2.5 ${btn.color} ${btn.textColor} rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5`;

  if (btn.external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
        aria-label={btn.ariaLabel}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="text-xs font-semibold whitespace-nowrap">{btn.label}</span>
      </a>
    );
  }

  return (
    <Link to={to} className={sharedClasses} aria-label={btn.ariaLabel}>
      <Icon className="w-4 h-4 shrink-0" />
      <span className="text-xs font-semibold whitespace-nowrap">{btn.label}</span>
    </Link>
  );
}

// ─── Mobile Action Button ─────────────────────────────────────

function MobileActionButton({ btn, href, to, Icon, index }) {
  return (
    <motion.div
      custom={index}
      variants={itemVariants}
      className="flex items-center gap-2"
    >
      {/* Label visible beside icon on mobile */}
      <span className="text-[11px] font-medium text-gray-700 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full shadow-sm whitespace-nowrap">
        {btn.shortLabel}
      </span>
      {btn.external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center w-12 h-12 ${btn.color} ${btn.textColor} rounded-full shadow-lg hover:shadow-xl transition-all duration-200 shrink-0`}
          aria-label={btn.ariaLabel}
        >
          <Icon className="w-5 h-5" />
        </a>
      ) : (
        <Link
          to={to}
          className={`flex items-center justify-center w-12 h-12 ${btn.color} ${btn.textColor} rounded-full shadow-lg hover:shadow-xl transition-all duration-200 shrink-0`}
          aria-label={btn.ariaLabel}
        >
          <Icon className="w-5 h-5" />
        </Link>
      )}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default memo(function FloatingCTA() {
  const { settings } = useSiteSettings();
  const phoneNumber = settings?.whatsapp || '';
  const [isOpen, setIsOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const observerRef = useRef(null);

  // Detect footer in viewport for auto-hide
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observerRef.current.observe(footer);

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  // Close mobile FAB on route change or scroll
  useEffect(() => {
    const handleClose = () => setIsOpen(false);
    window.addEventListener('scroll', handleClose, { once: true });
    return () => window.removeEventListener('scroll', handleClose);
  }, [isOpen]);

  const opacity = footerVisible ? 0.2 : 1;
  const pointerEvents = footerVisible ? 'none' : 'auto';

  const whatsappUrl = phoneNumber ? generateWhatsAppUrl(phoneNumber) : '';

  // Filter out WhatsApp if no number configured
  const visibleButtons = BUTTONS.filter((b) => b.key !== 'whatsapp' || phoneNumber);

  return (
    <div
      className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-4"
      style={{ opacity, pointerEvents, transition: 'opacity 0.4s ease' }}
    >
      {/* ── Desktop: Visible Stack ── */}
      <div className="hidden md:flex flex-col items-end gap-4" role="group" aria-label="Contact actions">
        {visibleButtons.map((btn) => {
          const Icon = btn.icon;
          return (
            <DesktopButton
              key={btn.key}
              btn={btn}
              href={btn.key === 'whatsapp' && phoneNumber ? whatsappUrl : undefined}
              to={btn.key !== 'whatsapp' ? btn.link : undefined}
              Icon={Icon}
            />
          );
        })}
      </div>

      {/* ── Mobile: Expandable FAB ── */}
      <div className="md:hidden flex flex-col items-end gap-4">
        {/* Expanded Buttons */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="fab-actions"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex flex-col items-end gap-4"
            >
              {visibleButtons.map((btn, i) => {
                const Icon = btn.icon;
                return (
                  <MobileActionButton
                    key={btn.key}
                    btn={btn}
                    href={btn.key === 'whatsapp' && phoneNumber ? whatsappUrl : undefined}
                    to={btn.key !== 'whatsapp' ? btn.link : undefined}
                    Icon={Icon}
                    index={i}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle FAB */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center justify-center w-14 h-14 bg-green-600 text-white rounded-full shadow-xl hover:shadow-2xl hover:bg-green-500 transition-all duration-200"
          aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
          aria-expanded={isOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <XIcon className="w-6 h-6" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircleIcon className="w-6 h-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
});
