import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FIRM_INFO, NAV_LINKS } from '../data/firmData';

/**
 * Single-tree responsive site navigation matching the reference top utility bar
 * and white header bar, using Blue + Emerald Green styling and multi-page routes.
 */
export default function Navbar({ currentPath = '/', onNavigate, onSelectServiceCategory }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const submenuRef = useRef(null);
  const triggerRef = useRef(null);
  const dropdownItemRef = useRef(null);

  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 30rem)').matches : true
  );
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const hoverPreviewRef = useRef(false);
  const isWideRef = useRef(isWide);

  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    const submenu = submenuRef.current;
    const trigger = triggerRef.current;
    if (!header || !menu || !submenu || !trigger) return;

    const mediaQuery = window.matchMedia('(min-width: 30rem)');

    const syncLayout = () => {
      const fits = mediaQuery.matches;
      const menuWasOpen =
        !isWideRef.current &&
        typeof menu.matches === 'function' &&
        menu.matches(':popover-open');

      isWideRef.current = fits;
      setIsWide(fits);

      if (fits) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
        submenu.setAttribute('popover', 'auto');
        submenu.hidden = false;
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        submenu.removeAttribute('popover');
        submenu.hidden = true;
        setSubmenuOpen(false);
        trigger.setAttribute('aria-expanded', 'false');
        if (menuWasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open or unsupported
          }
        }
      }
    };

    syncLayout();
    mediaQuery.addEventListener('change', syncLayout);

    const onSubmenuToggle = (event) => {
      if (!isWideRef.current) return;
      const open = event.newState === 'open';
      setSubmenuOpen(open);
      trigger.setAttribute('aria-expanded', String(open));

      if (!open) {
        hoverPreviewRef.current = false;
        return;
      }

      if (!CSS.supports('position-area', 'block-end')) {
        const tRect = trigger.getBoundingClientRect();
        const sRect = submenu.getBoundingClientRect();
        let top = tRect.bottom + 8;
        if (top + sRect.height > window.innerHeight) {
          top = Math.max(8, tRect.top - sRect.height - 8);
        }
        const left = Math.max(8, Math.min(tRect.left, window.innerWidth - sRect.width - 8));
        submenu.style.top = `${top}px`;
        submenu.style.left = `${left}px`;
      }
    };

    submenu.addEventListener('toggle', onSubmenuToggle);

    return () => {
      mediaQuery.removeEventListener('change', syncLayout);
      submenu.removeEventListener('toggle', onSubmenuToggle);
    };
  }, []);

  const closeAllMenus = () => {
    const menu = menuRef.current;
    const submenu = submenuRef.current;
    const trigger = triggerRef.current;

    if (submenu && typeof submenu.matches === 'function' && submenu.matches(':popover-open')) {
      try {
        submenu.hidePopover();
      } catch {
        // Ignore
      }
    }
    if (!isWideRef.current && submenu) {
      submenu.hidden = true;
    }
    setSubmenuOpen(false);
    hoverPreviewRef.current = false;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');

    if (menu && typeof menu.matches === 'function' && menu.matches(':popover-open')) {
      try {
        menu.hidePopover();
      } catch {
        // Ignore
      }
    }
  };

  const handleRouteClick = (event, path, extraAction) => {
    event.preventDefault();
    extraAction?.();
    closeAllMenus();
    onNavigate?.(path);
  };

  const handleSubmenuTriggerClick = (event) => {
    const submenu = submenuRef.current;
    const trigger = triggerRef.current;
    if (!submenu || !trigger) return;

    if (isWideRef.current) {
      if (hoverPreviewRef.current) {
        hoverPreviewRef.current = false;
        event.preventDefault();
        return;
      }
      return;
    }

    event.preventDefault();
    const nextOpen = submenu.hidden;
    submenu.hidden = !nextOpen;
    setSubmenuOpen(nextOpen);
    trigger.setAttribute('aria-expanded', String(nextOpen));
  };

  const handleDropdownPointerEnter = (event) => {
    if (!isWideRef.current) return;
    if (!window.matchMedia('(hover: hover)').matches || event.pointerType === 'touch') return;
    const submenu = submenuRef.current;
    const trigger = triggerRef.current;
    if (!submenu || !trigger) return;

    if (typeof submenu.matches === 'function' && !submenu.matches(':popover-open')) {
      hoverPreviewRef.current = true;
      try {
        submenu.showPopover({ source: trigger });
      } catch {
        try {
          submenu.showPopover();
        } catch {
          // Ignore
        }
      }
    }
  };

  const handleDropdownPointerLeave = () => {
    if (!isWideRef.current || !hoverPreviewRef.current) return;
    const submenu = submenuRef.current;
    if (submenu && typeof submenu.matches === 'function' && submenu.matches(':popover-open')) {
      try {
        submenu.hidePopover();
      } catch {
        // Ignore
      }
    }
    hoverPreviewRef.current = false;
  };

  const handleDropdownFocusOut = (event) => {
    if (!isWideRef.current) return;
    const wrapper = dropdownItemRef.current;
    const submenu = submenuRef.current;
    if (!wrapper || !submenu) return;
    if (event.relatedTarget && !wrapper.contains(event.relatedTarget)) {
      if (typeof submenu.matches === 'function' && submenu.matches(':popover-open')) {
        try {
          submenu.hidePopover();
        } catch {
          // Ignore
        }
      }
    }
  };

  return (
    <>
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <div className="top-utility-group">
            <span className="top-utility-item">
              <MapPin size={13} aria-hidden="true" />
              <span>Office: {FIRM_INFO.cityShort}</span>
            </span>
            <span className="top-utility-item">
              <Clock size={13} aria-hidden="true" />
              <span>{FIRM_INFO.hours}</span>
            </span>
            <a className="top-utility-item" href={FIRM_INFO.phoneHref}>
              <Phone size={13} aria-hidden="true" />
              <span className="tabular-nums">{FIRM_INFO.phone}</span>
            </a>
            <a className="top-utility-item" href={`mailto:${FIRM_INFO.email}`}>
              <Mail size={13} aria-hidden="true" />
              <span>{FIRM_INFO.email}</span>
            </a>
          </div>

          <div className="top-utility-actions">
            <a
              className="utility-pill-blue"
              href="/tax-calendar"
              onClick={(e) => handleRouteClick(e, '/tax-calendar')}
            >
              <CalendarCheck size={13} aria-hidden="true" />
              <span>Tax Calendar 2025</span>
            </a>
            <a
              className="utility-pill-green"
              href={FIRM_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={13} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className={`site-header${isWide ? ' is-wide' : ''}`}>
        <a href="#main-heading" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <div ref={innerRef} className="container header-inner">
          <a
            className="site-logo"
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
          >
            <span className="logo-text">
              <span className="logo-title">{FIRM_INFO.name}</span>
              <span className="logo-sub">{FIRM_INFO.tagline}</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
            >
              <Menu size={17} aria-hidden="true" />
              <span>Menu</span>
            </button>

            <ul ref={menuRef} id="site-menu" className="site-menu">
              {NAV_LINKS.map((item) => {
                const isCurrent = currentPath === item.path;

                if (item.submenu) {
                  return (
                    <li
                      key={item.label}
                      ref={dropdownItemRef}
                      className="nav-dropdown"
                      onPointerEnter={handleDropdownPointerEnter}
                      onPointerLeave={handleDropdownPointerLeave}
                      onBlur={handleDropdownFocusOut}
                    >
                      <button
                        ref={triggerRef}
                        className={`dropdown-trigger${isCurrent ? ' is-active' : ''}`}
                        type="button"
                        aria-expanded={submenuOpen}
                        aria-controls="services-menu"
                        {...(isWide ? { popoverTarget: 'services-menu' } : {})}
                        onClick={handleSubmenuTriggerClick}
                      >
                        <span>{item.label}</span>
                        <ChevronDown size={15} aria-hidden="true" />
                      </button>

                      <ul ref={submenuRef} id="services-menu" className="dropdown-list">
                        {item.submenu.map((sub) => (
                          <li key={sub.label}>
                            <a
                              className="dropdown-item"
                              href={sub.path}
                              onClick={(e) =>
                                handleRouteClick(e, sub.path, () =>
                                  onSelectServiceCategory?.(sub.category)
                                )
                              }
                            >
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <a
                      className="nav-link"
                      href={item.path}
                      aria-current={isCurrent ? 'page' : undefined}
                      onClick={(e) => handleRouteClick(e, item.path)}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}

              <li className="nav-cta-item">
                <a
                  className="btn btn-green"
                  href="/book-consultation"
                  onClick={(e) => handleRouteClick(e, '/book-consultation')}
                >
                  <Calendar size={15} aria-hidden="true" />
                  <span>Book Consultation</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
