'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import {
  Menu, X, ChevronDown, ChevronRight,
  Brain, Cpu, Database, Code2, Palette, Smartphone, Bot,
  GitMerge, Building2, Zap, Layers, Users, Cloud,
} from 'lucide-react';

const logoSrc =
  '/images/true-north-v1.webp';

type SubItem = { name: string; path: string };

type DropdownItem = {
  name: string;
  path: string;
  header?: boolean;
  divider?: boolean;
  subItems?: SubItem[];
};

type MegaItem = {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
};

type NavLink = {
  name: string;
  path: string;
  dropdown?: DropdownItem[];
  mega?: MegaItem[];
};

const capabilitiesServices: MegaItem[] = [
  { name: 'AI & ML Advisory', path: '/capabilities/ai-services', icon: Brain, desc: 'Strategy and roadmap for AI adoption' },
  { name: 'Artificial Intelligence', path: '/capabilities/artificial-intelligence', icon: Cpu, desc: 'LLMs, agents, and intelligent automation' },
  { name: 'Big Data', path: '/capabilities/big-data', icon: Database, desc: 'Data pipelines, lakes, and analytics' },
  { name: 'Software Development', path: '/capabilities/software-development', icon: Code2, desc: 'Full-stack engineering and scalable systems' },
  { name: 'UX Design Studio', path: '/capabilities/ux-design', icon: Palette, desc: 'Research-led, human-centred product design' },
  { name: 'Mobile App Development', path: '/capabilities/mobile-app', icon: Smartphone, desc: 'Native and cross-platform mobile apps' },
  { name: 'RPA', path: '/capabilities/rpa', icon: Bot, desc: 'Automate workflows, eliminate repetition' },
  { name: 'DevOps Consulting', path: '/capabilities/devops', icon: GitMerge, desc: 'CI/CD pipelines and cloud infrastructure' },
  { name: 'Global Capability Center', path: '/capability-centre', icon: Building2, desc: 'Build and operate your offshore tech hub' },
  { name: 'Digital Transformation', path: '/capabilities/digital-transformation', icon: Zap, desc: 'End-to-end modernisation programmes' },
  { name: 'Platform Strategy', path: '/capabilities/platform-strategy', icon: Layers, desc: 'Architecture and product strategy for scale' },
  { name: 'Talent & RPO', path: '/capabilities/talent-org', icon: Users, desc: 'Hire, build, and grow your teams' },
  { name: 'Cloud Services', path: '/capabilities/cloud-services', icon: Cloud, desc: 'Cloud migration and managed services' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredSub, setHoveredSub] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const [mobileOpenSub, setMobileOpenSub] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const subCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSub = (name: string) => {
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    setHoveredSub(name);
  };
  const scheduleCloseSub = () => {
    if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
    subCloseTimer.current = setTimeout(() => setHoveredSub(null), 250);
  };

  // Firm up the header once the page has scrolled under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Soft pill that slides between top-level links on hover.
  const hoverPill = (name: string) =>
    hoveredNav === name && (
      <motion.span
        layoutId="nav-hover"
        className="absolute -inset-x-3 -inset-y-1.5 -z-10 rounded-full bg-navy/[0.06]"
        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
      />
    );

  const isActive = (path: string) =>
    pathname === path ? 'text-brand' : 'text-grey hover:text-navy';

  const navLinks: NavLink[] = [
    { name: 'Home', path: '/' },
    {
      name: 'Sectors',
      path: '/sectors',
      dropdown: [
        { name: 'All Sectors', path: '/sectors', header: true },
        { name: 'Healthcare', path: '/sectors/healthcare' },
        { name: 'D2C', path: '/sectors/d2c' },
        { name: 'BFSI', path: '/sectors/bfsi' },
        { name: 'Media', path: '/sectors/media' },
        { name: 'Education', path: '/sectors/education' },
        { name: 'Retail & Fashion', path: '/sectors/retail-fashion' },
        { name: 'FMCG, Food & Beverages', path: '/sectors/fmcg' },
        { name: 'B2B Commerce', path: '/sectors/b2b-commerce' },
        { name: 'Consumer Internet', path: '/sectors/consumer-internet' },
        { name: 'Enterprise SaaS', path: '/sectors/enterprise-saas' },
        { name: 'Tech-enabled Services', path: '/sectors/tech-enabled-services' },
        { name: 'Public Sector & Social Impact', path: '/sectors/public-sector' },
        { name: 'Logistics & Supply Chain', path: '/sectors/logistics' },
        { name: 'Travel & Hospitality', path: '/sectors/travel-hospitality' },
        { name: 'LegalTech & RegTech', path: '/sectors/legaltech' },
      ],
    },
    {
      name: 'Engines',
      path: '/capabilities',
      dropdown: [
        { name: 'All Engines', path: '/capabilities', header: true },
        {
          name: 'Build',
          path: '/capabilities#build',
          subItems: [
            { name: 'AI & Tech', path: '/capabilities/ai-tech' },
            { name: 'Product & Design', path: '/capabilities/product-research' },
            { name: 'Brand & Marketing', path: '/capabilities/brand-marketing' },
          ],
        },
        {
          name: 'Scale',
          path: '/capabilities#scale',
          subItems: [
            { name: 'Growth: GTM, Sales & Partnerships', path: '/capabilities/growth-revenue' },
            { name: 'Operations & CX', path: '/capabilities/operations' },
            { name: 'People & Org', path: '/capabilities/talent-culture' },
            { name: 'Finance & Accounting', path: '/capabilities/finance-accounting' },
          ],
        },
        {
          name: 'Invest',
          path: '/capabilities#invest',
          subItems: [
            { name: 'Venture Capital', path: '/capabilities/venture-capital' },
            { name: 'M&A', path: '/capabilities/mergers-acquisitions' },
            { name: 'Legal & Compliance', path: '/capabilities/legal' },
          ],
        },
      ],
    },
    {
      name: 'Industries',
      path: '/startups',
      dropdown: [
        { name: 'Ventures', path: '/startups' },
        { name: 'SME', path: '/sme' },
        { name: 'Corporate', path: '/corporate' },
        { name: 'Investors', path: '/investors' },
        { name: 'AI GCC Centre', path: '/capability-centre', divider: true },
      ],
    },
    { name: 'Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-grey/30 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'bg-warm-white/95 shadow-[0_10px_30px_-18px_rgba(11,31,59,0.35)]' : 'bg-warm-white/90'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-display font-medium tracking-tight flex items-center gap-2 relative z-50"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={logoSrc}
            alt="Maxinor Logo"
            width={32}
            height={32}
            priority
            className="w-7 h-7 rounded-[99px] object-cover"
          />
          MAXINOR
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex gap-8 text-sm font-medium tracking-wide" onMouseLeave={() => setHoveredNav(null)}>
          {navLinks.map((link) =>
            link.mega ? (
              /* Mega-menu item */
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => { setOpenDropdown(link.name); setHoveredNav(link.name); }}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.path}
                  className={`relative transition-colors flex items-center gap-1 ${isActive(link.path)}`}
                >
                  {hoverPill(link.name)}
                  {link.name}
                  <motion.span animate={{ rotate: openDropdown === link.name ? 180 : 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </motion.span>
                </Link>

                <AnimatePresence>
                  {openDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 bg-navy text-warm-white border border-white/10 rounded-2xl shadow-2xl mt-2 p-6"
                      style={{ width: '720px' }}
                    >
                      {/* Header row */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs uppercase tracking-[0.15em] font-semibold text-warm-white/50">
                          All Services
                        </span>
                        <Link
                          href="/capabilities"
                          className="text-xs text-brand hover:text-brand/80 transition-colors flex items-center gap-1"
                        >
                          View all capabilities
                          <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                      <div className="border-t border-white/10 mb-4" />

                      {/* 3-column service grid */}
                      <div className="grid grid-cols-3 gap-1.5">
                        {link.mega.map((item) => (
                          <Link
                            key={item.path}
                            href={item.path}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-brand/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand/30 transition-colors mt-0.5">
                              <item.icon className="w-4 h-4 text-brand" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-warm-white group-hover:text-brand transition-colors leading-snug">
                                {item.name}
                              </div>
                              <div className="text-xs text-warm-white/45 mt-0.5 leading-snug">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : link.dropdown ? (
              /* Standard dropdown item */
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => { setOpenDropdown(link.name); setHoveredSub(null); setHoveredNav(link.name); }}
                onMouseLeave={() => {
                  if (subCloseTimer.current) clearTimeout(subCloseTimer.current);
                  setOpenDropdown(null);
                  setHoveredSub(null);
                }}
              >
                <Link
                  href={link.path}
                  className={`relative transition-colors flex items-center gap-1 ${isActive(link.path)}`}
                >
                  {hoverPill(link.name)}
                  {link.name}
                  <motion.span animate={{ rotate: openDropdown === link.name ? 180 : 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </motion.span>
                </Link>

                <AnimatePresence>
                  {openDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      // A long list (the fifteen sectors) sits in two columns, so it fits a short laptop window.
                      className={`absolute top-full left-0 bg-navy text-warm-white border border-grey/30 rounded-2xl shadow-2xl py-3 mt-2 ${
                        link.dropdown!.length > 9 ? 'grid grid-cols-2' : ''
                      }`}
                      style={{ minWidth: link.dropdown!.length > 9 ? '30rem' : '13rem' }}
                    >
                      {link.dropdown!.map((sub, si) => (
                        <div
                          key={sub.path}
                          className={`relative ${sub.header ? 'col-span-2' : ''}`}
                          onMouseEnter={() => sub.subItems && openSub(sub.name)}
                          onMouseLeave={() => sub.subItems && scheduleCloseSub()}
                        >
                          {sub.header && si > 0 && <div className="mx-6 my-2 border-t border-white/10" />}
                          {sub.divider && <div className="mx-6 my-2 border-t border-white/10" />}

                          {sub.subItems ? (
                            <Link
                              href={sub.path}
                              className="flex items-center justify-between px-6 py-2.5 text-warm-white/80 transition-colors hover:text-brand"
                            >
                              {sub.name}
                              <ChevronRight className="h-3.5 w-3.5 opacity-40" />
                            </Link>
                          ) : (
                            <Link
                              href={sub.path}
                              className={`block px-6 py-2.5 transition-colors hover:text-brand ${
                                sub.header
                                  ? 'font-semibold text-warm-white text-xs uppercase tracking-[0.15em] pb-2'
                                  : 'text-warm-white/80'
                              }`}
                            >
                              {sub.name}
                            </Link>
                          )}

                          {sub.header && <div className="mx-6 mt-1 mb-2 border-t border-white/10" />}

                          {/* Side flyout for this group only — positioned beside the row, does not push other rows */}
                          {sub.subItems && (
                            <AnimatePresence>
                              {hoveredSub === sub.name && (
                                <motion.div
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.15 }}
                                  onMouseEnter={() => openSub(sub.name)}
                                  onMouseLeave={() => scheduleCloseSub()}
                                  className="absolute left-full top-0 ml-1 bg-navy text-warm-white border border-grey/30 rounded-2xl shadow-2xl py-3"
                                  style={{ minWidth: '15rem' }}
                                >
                                  {sub.subItems.map((si2) => (
                                    <Link
                                      key={si2.path}
                                      href={si2.path}
                                      className="block px-6 py-2.5 text-sm text-warm-white/80 transition-colors hover:text-brand"
                                    >
                                      {si2.name}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Plain link */
              <Link
                key={link.path}
                href={link.path}
                onMouseEnter={() => setHoveredNav(link.name)}
                className={`relative transition-colors ${isActive(link.path)}`}
              >
                {hoverPill(link.name)}
                {link.name}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium tracking-wide bg-white/80 text-navy hover:bg-brand hover:text-warm-white border border-grey/40 transition-all duration-300 rounded-full active:scale-[0.97]"
          >
            Get in Touch
          </Link>
        </div>

        <button
          className="lg:hidden relative z-50 p-2 text-navy/80 hover:text-brand transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 bg-warm-white/95 backdrop-blur-xl border-b border-grey/30 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col px-6 py-8 gap-6">
              {navLinks.map((link) =>
                link.mega ? (
                  /* Mobile mega: collapsible flat list */
                  <div key={link.path} className="flex flex-col">
                    <button
                      onClick={() => setMobileOpenDropdown(mobileOpenDropdown === link.name ? null : link.name)}
                      className={`flex items-center justify-between text-lg font-medium tracking-wide w-full ${isActive(link.path)}`}
                    >
                      {link.name}
                      <motion.span animate={{ rotate: mobileOpenDropdown === link.name ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {mobileOpenDropdown === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 mt-3 ml-2 border-l-2 border-brand/30 pl-4">
                            {link.mega.map((item) => (
                              <Link
                                key={item.path}
                                href={item.path}
                                onClick={() => { setIsOpen(false); setMobileOpenDropdown(null); }}
                                className={`py-2 text-base font-medium tracking-wide ${isActive(item.path)}`}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : link.dropdown ? (
                  /* Mobile standard dropdown */
                  <div key={link.path} className="flex flex-col">
                    <button
                      onClick={() => setMobileOpenDropdown(mobileOpenDropdown === link.name ? null : link.name)}
                      className={`flex items-center justify-between text-lg font-medium tracking-wide w-full ${isActive(link.path)}`}
                    >
                      {link.name}
                      <motion.span animate={{ rotate: mobileOpenDropdown === link.name ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {mobileOpenDropdown === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 mt-3 ml-2 border-l-2 border-brand/30 pl-4">
                            {link.dropdown.map((sub) => (
                              <div key={sub.path}>
                                {sub.subItems ? (
                                  <>
                                    <button
                                      onClick={() => setMobileOpenSub(mobileOpenSub === sub.name ? null : sub.name)}
                                      className={`flex items-center justify-between w-full py-2 text-base font-medium tracking-wide ${isActive(sub.path)}`}
                                    >
                                      {sub.name}
                                      <motion.span animate={{ rotate: mobileOpenSub === sub.name ? 90 : 0 }} transition={{ duration: 0.15 }}>
                                        <ChevronRight className="w-4 h-4" />
                                      </motion.span>
                                    </button>
                                    <AnimatePresence>
                                      {mobileOpenSub === sub.name && (
                                        <motion.div
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: 'auto', opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          transition={{ duration: 0.15 }}
                                          className="overflow-hidden"
                                        >
                                          <div className="flex flex-col gap-1 ml-3 pl-3 border-l border-brand/20">
                                            {sub.subItems.map((si2) => (
                                              <Link
                                                key={si2.path}
                                                href={si2.path}
                                                onClick={() => { setIsOpen(false); setMobileOpenDropdown(null); setMobileOpenSub(null); }}
                                                className={`py-1.5 text-sm font-medium tracking-wide ${isActive(si2.path)}`}
                                              >
                                                {si2.name}
                                              </Link>
                                            ))}
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </>
                                ) : (
                                  <Link
                                    href={sub.path}
                                    onClick={() => { setIsOpen(false); setMobileOpenDropdown(null); }}
                                    className={`py-2 text-base font-medium tracking-wide ${isActive(sub.path)}`}
                                  >
                                    {sub.name}
                                  </Link>
                                )}
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  /* Plain link */
                  <Link
                    key={link.path}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium tracking-wide ${isActive(link.path)}`}
                  >
                    {link.name}
                  </Link>
                ),
              )}
              <div className="pt-6 border-t border-grey/40">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex w-full items-center justify-center px-6 py-4 text-sm font-medium tracking-wide bg-brand text-warm-white hover:bg-brand/90 transition-all duration-300 rounded-xl shadow-[0_0_20px_rgba(243,111,33,0.1)]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgress />
    </header>
  );
}
