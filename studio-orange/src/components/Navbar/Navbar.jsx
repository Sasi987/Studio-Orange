import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../../data/siteData';
import { navbarMenus } from '../../data/navigationData';
import './Navbar.css';

function Chevron({ nested = false }) {
  return <span className={nested ? 'nav-chevron nested-chevron' : 'nav-chevron'} aria-hidden="true" />;
}

function routeClass({ isActive }, baseClass) {
  return `${baseClass}${isActive ? ' active' : ''}`;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [openNested, setOpenNested] = useState(null);
  const headerRef = useRef(null);
  const mainButtons = useRef({});
  const hoverOpenedMenu = useRef(null);
  const hoverOpenedNested = useRef(null);
  const location = useLocation();

  function closeMenus() {
    setOpenMenu(null);
    setOpenNested(null);
  }

  function closeAfterNavigation() {
    closeMenus();
    setMobileOpen(false);
  }

  function canHover() {
    return window.innerWidth > 1279 && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  }

  function openMenuOnHover(label) {
    if (canHover() && openMenu !== label) {
      hoverOpenedMenu.current = label;
      setOpenMenu(label);
      setOpenNested(null);
    }
  }

  function openNestedOnHover(key) {
    if (canHover() && openNested !== key) {
      hoverOpenedNested.current = key;
      setOpenNested(key);
    }
  }

  useEffect(() => {
    closeAfterNavigation();
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMenus();
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        const activeMenu = openMenu;
        closeMenus();
        setMobileOpen(false);
        if (activeMenu) mainButtons.current[activeMenu]?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  function renderItems(items, parentKey) {
    return items.map((item) => {
      const key = `${parentKey}:${item.label}`;
      const hasChildren = Boolean(item.children?.length);
      const isExpanded = openNested === key;
      const nestedId = `submenu-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

      return (
        <div
          className={`dropdown-entry${hasChildren ? ' has-children' : ''}${isExpanded ? ' expanded' : ''}`}
          key={key}
          onMouseEnter={() => hasChildren && openNestedOnHover(key)}
          onMouseLeave={() => {
            if (hasChildren && canHover()) {
              hoverOpenedNested.current = null;
              setOpenNested(null);
            }
          }}
        >
          {hasChildren ? (
            <div className="dropdown-parent-row">
              <NavLink
                className={({ isActive }) => routeClass({ isActive }, 'dropdown-link')}
                to={item.path}
                onClick={closeAfterNavigation}
              >
                {item.label}
              </NavLink>
              <button
                type="button"
                className="dropdown-nested-toggle"
                aria-label={`${isExpanded ? 'Close' : 'Open'} ${item.label} submenu`}
                aria-expanded={isExpanded}
                aria-controls={nestedId}
                onClick={() => {
                  if (hoverOpenedNested.current === key) {
                    hoverOpenedNested.current = null;
                    setOpenNested(key);
                  } else {
                    setOpenNested(isExpanded ? null : key);
                  }
                }}
              >
                <Chevron nested />
              </button>
            </div>
          ) : (
            <NavLink
              className={({ isActive }) => routeClass({ isActive }, 'dropdown-link')}
              to={item.path}
              onClick={closeAfterNavigation}
            >
              {item.label}
            </NavLink>
          )}
          {hasChildren && isExpanded && (
            <div className="nested-dropdown" id={nestedId}>
              {renderItems(item.children, key)}
            </div>
          )}
        </div>
      );
    });
  }

  return (
    <header className="site-header" ref={headerRef}>
      <Link className="brand" to="/" onClick={closeAfterNavigation} aria-label="Studio Orange home">
        {site.logo ? (
          <img src={site.logo} alt="Studio Orange" />
        ) : (
          <>
            <strong>Studio Orange</strong>
            <small>We Love Photography</small>
          </>
        )}
      </Link>

      <button
        type="button"
        className="hamburger"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        aria-controls="primary-navigation"
        onClick={() => {
          setMobileOpen(!mobileOpen);
          closeMenus();
        }}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="primary-navigation"
        className={`nav${mobileOpen ? ' open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="nav-links">
          {navbarMenus.map((menu) => {
            const isExpanded = openMenu === menu.label;
            const alignRight = menu.label === 'More' || menu.label === 'Locations';
            const menuId = `menu-${menu.label.toLowerCase().replace(/\s+/g, '-')}`;

            return (
              <div
                className={`navitem${alignRight ? ' align-right' : ''}${isExpanded ? ' expanded' : ''}`}
                key={menu.label}
                onMouseEnter={() => openMenuOnHover(menu.label)}
                onMouseLeave={() => {
                  if (canHover()) {
                    hoverOpenedMenu.current = null;
                    closeMenus();
                  }
                }}
              >
                <div className="nav-top">
                  <NavLink
                    className={({ isActive }) => routeClass({ isActive }, 'nav-route')}
                    to={menu.path}
                    onClick={closeAfterNavigation}
                  >
                    {menu.label}
                  </NavLink>
                  <button
                    type="button"
                    className="nav-toggle"
                    ref={(element) => { mainButtons.current[menu.label] = element; }}
                    aria-label={`${isExpanded ? 'Close' : 'Open'} ${menu.label} menu`}
                    aria-expanded={isExpanded}
                    aria-haspopup="true"
                    aria-controls={menuId}
                    onClick={() => {
                      if (hoverOpenedMenu.current === menu.label) {
                        hoverOpenedMenu.current = null;
                        setOpenMenu(menu.label);
                        setOpenNested(null);
                      } else {
                        setOpenMenu(isExpanded ? null : menu.label);
                        setOpenNested(null);
                      }
                    }}
                  >
                    <Chevron />
                  </button>
                </div>
                {isExpanded && (
                  <div className="dropdown" id={menuId}>
                    {renderItems(menu.items, menu.label)}
                  </div>
                )}
              </div>
            );
          })}

          <NavLink
            className={({ isActive }) => routeClass({ isActive }, 'nav-direct-link')}
            to="/careers"
            onClick={closeAfterNavigation}
          >
            CAREERS
          </NavLink>
        </div>
        <div className="navactions">
          <Link className="nav-action" to={site.shop} onClick={closeAfterNavigation}>Shop</Link>
          <a
            className="nav-action"
            href={`tel:${site.phone}`}
            onClick={closeAfterNavigation}
          >
            Call +91 99448 45945
          </a>
          <Link className="nav-action nav-book" to={site.booking} onClick={closeAfterNavigation}>
            Book Us Now
          </Link>
        </div>
      </nav>
    </header>
  );
}
