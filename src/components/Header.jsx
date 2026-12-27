import React from "react";
export default function Header() {
  return (
    <header className="header" data-module="header">
      <div className="header__layer">
        <div className="container container--bleed header__inner">
          <a className="brandmark" href="/" aria-label="SHUBH Hotel, home">
            <svg
              className="brandmark__svg"
              viewBox="0 0 56 56"
              aria-hidden="true"
            >
              <path
                d="M8 50V27a20 20 0 0 1 40 0v23H8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M37 21c-3-6-15-6-17 1-2 8 17 6 17 14 0 8-13 10-18 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="site-menu"
          >
            <svg
              className="menu-toggle__icon"
              viewBox="0 0 35 24"
              aria-hidden="true"
            >
              <path d="M0 0H35V4H0V0Z" />
              <path d="M0 10H35V14H0V10Z" />
              <path d="M0 20H35V24H0V20Z" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className="header__layer header__layer--over-dark"
        data-ref="overlay"
        aria-hidden="true"
        inert
      >
        <div className="container container--bleed header__inner">
          <span className="brandmark">
            <svg
              className="brandmark__svg"
              viewBox="0 0 56 56"
              aria-hidden="true"
            >
              <path
                d="M8 50V27a20 20 0 0 1 40 0v23H8Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M37 21c-3-6-15-6-17 1-2 8 17 6 17 14 0 8-13 10-18 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </span>
          <span className="menu-toggle">
            <svg
              className="menu-toggle__icon"
              viewBox="0 0 35 24"
              aria-hidden="true"
            >
              <path d="M0 0H35V4H0V0Z" />
              <path d="M0 10H35V14H0V10Z" />
              <path d="M0 20H35V24H0V20Z" />
            </svg>
          </span>
        </div>
      </div>
    </header>
  );
}
