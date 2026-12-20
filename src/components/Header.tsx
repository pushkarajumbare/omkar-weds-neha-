import { useEffect, useState } from 'react';
import { Menu, X, Globe, RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { useLanguage } from '../context/LanguageContext';

export interface NavItem {
  id: string;
  label: string;
}

interface HeaderProps {
  items: NavItem[];
  activeId: string;
  onReplayWelcome: () => void;
}

export function Header({ items, activeId, onReplayWelcome }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#c7ab7a]/30 bg-[#fdfaf7]/90 shadow-[0_6px_28px_-18px_rgba(114,54,69,0.22)] backdrop-blur-md'
            : 'bg-[#fdfaf7]/65 backdrop-blur-sm'
        }`}
      >
        {/* Reading progress hairline */}
        <div
          className="h-[2px] bg-gradient-to-r from-[#d4bc91] via-[#b86c7a] to-[#d4bc91] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Couple Brand / Home link */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex shrink-0 items-center gap-2.5 text-left transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c7ab7a]/55 bg-[#fbf0ee] font-display text-xs font-semibold text-[#7c3d4c]">
              {weddingConfig.brand.monogram.replace(/\s+/g, '')}
            </span>
            <span className="hidden font-display text-lg font-semibold tracking-wide text-[#7c3d4c] sm:inline">
              {language === 'mr' ? 'ओंकार आणि नेहा' : 'Omkar & Neha'}
            </span>
          </button>

          {/* Desktop concise single-row navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#7c3d4c] bg-[#f7e9e8]/80'
                      : 'text-[#5f4e4a] hover:text-[#7c3d4c] hover:bg-[#f9efed]/60'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-0.5 h-[1.5px] rounded-full bg-[#b99962]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right controls: Language Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-full border border-[#c7ab7a]/50 bg-[#fffdfb]/90 p-0.5 shadow-sm"
              role="group"
              aria-label={t.nav.languageLabel}
            >
              <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#8e6f3b] sm:block" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-all sm:px-3 sm:text-xs ${
                  language === 'en'
                    ? 'bg-[#8c4656] text-[#fffdfb] shadow-xs'
                    : 'text-[#6b5954] hover:text-[#7c3d4c]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('mr')}
                aria-pressed={language === 'mr'}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all sm:px-3 sm:text-xs ${
                  language === 'mr'
                    ? 'bg-[#8c4656] text-[#fffdfb] shadow-xs'
                    : 'text-[#6b5954] hover:text-[#7c3d4c]'
                }`}
              >
                मराठी
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c7ab7a]/45 bg-[#fffdfb] text-[#7c3d4c] transition-colors hover:bg-[#f8ecea] lg:hidden"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 lg:hidden modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-[#3c2f2d]/30 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="modal-content absolute inset-y-0 right-0 flex w-[min(86vw,320px)] flex-col border-l border-[#c7ab7a]/40 bg-[#fdfaf7] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#c7ab7a]/25 pb-4">
              <div>
                <p className="font-display text-xl font-semibold text-[#7c3d4c]">
                  {language === 'mr' ? 'ओंकार आणि नेहा' : 'Omkar Weds Neha'}
                </p>
                <p className="text-xs text-[#7f6d68]">
                  {weddingConfig.brand.city[language]}, {weddingConfig.brand.state[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c7ab7a]/45 bg-[#fffdfb] text-[#7c3d4c]"
                aria-label={t.nav.closeMenu}
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-1 flex-col gap-1 overflow-y-auto">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#f8ecea] text-[#7c3d4c] border border-[#c7ab7a]/35'
                        : 'text-[#524340] hover:bg-[#faf2ef]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#b99962]" />}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 space-y-3 border-t border-[#c7ab7a]/25 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayWelcome();
                }}
                className="btn-outline flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.replayWelcome}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
