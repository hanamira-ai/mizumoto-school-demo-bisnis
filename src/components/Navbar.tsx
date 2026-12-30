import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { buildWhatsAppUrl } from '../config/site';
import { NAV_LINKS, SITE_TEXT } from '../data/content';
import { BrandMonogram, CloseIcon, MenuIcon, WhatsAppIcon } from './Icons';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const waUrl = buildWhatsAppUrl();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label={SITE_TEXT.homeAriaLabel}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandMonogram className="h-9 w-9 shrink-0" />
          <span
            className="text-base font-extrabold tracking-tight text-primary sm:text-lg"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {SITE_TEXT.schoolName}
          </span>
        </Link>

        <nav
          aria-label={SITE_TEXT.navAriaLabel}
          className="hidden items-center gap-4 lg:flex xl:gap-5"
        >
          <ul className="flex items-center gap-3 xl:gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.to} className="shrink-0">
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `inline-block whitespace-nowrap rounded-md border-b-2 px-1 py-1.5 text-sm transition-colors ${
                      isActive
                        ? 'border-accent font-semibold text-primary'
                        : 'border-transparent font-medium text-text hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={SITE_TEXT.whatsappAriaLabel}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 xl:px-5"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{SITE_TEXT.whatsappCta}</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={
            menuOpen ? SITE_TEXT.closeMenuAriaLabel : SITE_TEXT.openMenuAriaLabel
          }
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-surface bg-background text-primary transition-colors hover:bg-surface lg:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={SITE_TEXT.navAriaLabel}
          className="border-t border-surface bg-background px-4 pb-5 pt-3 shadow-soft lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-lg border-l-4 px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'border-accent bg-surface font-semibold text-primary'
                        : 'border-transparent font-medium text-text hover:bg-surface hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-surface pt-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              aria-label={SITE_TEXT.whatsappAriaLabel}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{SITE_TEXT.whatsappCta}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
