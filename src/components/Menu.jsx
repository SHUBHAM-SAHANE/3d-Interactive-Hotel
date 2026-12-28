import React from "react";
export default function Menu() {
  return (
    <div
      className="menu"
      id="site-menu"
      data-module="menu"
      data-cue-source=""
      data-state="latest"
      aria-hidden="true"
    >
      <div className="menu__preview" data-ref="preview">
        <span className="menu__line menu__line--a" aria-hidden="true" />
        <span className="menu__line menu__line--b" aria-hidden="true" />
        <span className="menu__line menu__line--c" aria-hidden="true" />
        <span className="menu__line menu__line--v" aria-hidden="true" />
        <a
          className="menu__image"
          data-ref="image"
          href="/projects/aruz-palace/"
          aria-label="Explore hotel"
        >
          <div className="menu__shots" data-ref="shots" />
        </a>
        <div
          className="menu__panel menu__panel--latest"
          data-panel="latest"
          data-cue-source=""
        >
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Featured Hotel
            </span>
          </p>
          <div className="menu__latest">
            <p
              className="menu__title t-2xl"
              data-module="reveal"
              data-duration="0.7"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.27"
              data-reverse-speed="7"
            >
              Aruz palace
            </p>
            <p
              className="menu__loc t-base"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.33"
              data-reverse-speed="7"
            >
              Nashik, Maharashtra
            </p>
          </div>
        </div>
        <div
          className="menu__panel menu__panel--projects"
          data-panel="projects"
          data-cue-source=""
          inert
        >
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Our Hotels
            </span>
          </p>
          <ul className="menu__projects" data-ref="projects">
            <li>
              <a
                className="menu__project"
                href="/projects/aruz-palace/"
                data-latest=""
                data-transition-title="Aruz palace"
                data-transition-meta="Nashik, Maharashtra"
                data-image="/media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp"
                data-srcset="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
                data-title="Aruz palace"
                data-location="Nashik, Maharashtra"
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.27"
                  data-reverse-speed="7"
                >
                  Aruz palace
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.3"
                  data-reverse-speed="7"
                >
                  Nashik, Maharashtra
                </span>
              </a>
            </li>
            <li>
              <a
                className="menu__project"
                aria-disabled="true"
                data-blur=""
                data-transition-title="shubh palace"
                data-transition-meta="Akole, Maharashtra"
                data-image="/media/projects/2026/11/la-vida-group-escala-brisbane-1024x550.webp"
                data-srcset="/media/projects/2026/11/la-vida-group-escala-brisbane.webp 2400w, /media/projects/2026/11/la-vida-group-escala-brisbane-300x161.webp 300w, /media/projects/2026/11/la-vida-group-escala-brisbane-1024x550.webp 1024w, /media/projects/2026/11/la-vida-group-escala-brisbane-768x413.webp 768w, /media/projects/2026/11/la-vida-group-escala-brisbane-1536x826.webp 1536w, /media/projects/2026/11/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /media/projects/2026/11/la-vida-group-escala-brisbane-1200x645.webp 1200w"
                data-title="shubh palace"
                data-location="Akole, Maharashtra"
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.33"
                  data-reverse-speed="7"
                >
                  shubh palace
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.36"
                  data-reverse-speed="7"
                >
                  Akole, Maharashtra
                </span>
              </a>
            </li>
            <li>
              <a
                className="menu__project"
                aria-disabled="true"
                data-blur=""
                data-transition-title="Coming Soon"
                data-transition-meta=""
                data-image="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp"
                data-srcset="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
                data-title="Coming Soon"
                data-location=""
              >
                <span
                  className="menu__project-name"
                  data-module="reveal"
                  data-duration="0.7"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.39"
                  data-reverse-speed="7"
                >
                  Coming Soon
                </span>
                <span
                  className="menu__project-loc"
                  data-module="reveal"
                  data-duration="0.7"
                  data-reveal="lines"
                  data-when="cue"
                  data-cue="menu:0.5"
                  data-delay="0.42"
                  data-reverse-speed="7"
                />
              </a>
            </li>
          </ul>
        </div>
        <div
          className="menu__panel menu__panel--about"
          data-panel="about"
          data-cue-source=""
          inert
        >
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Our Mission
            </span>
          </p>
          <div className="menu__cell menu__cell--left menu__cell--upper">
            <p
              className="menu__statement t-lg"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.27"
              data-reverse-speed="7"
            >
              Boutique stays inspired by Indian cities, craft and cooking.
            </p>
          </div>
          <div className="menu__band">
            <div
              className="menu__mark-mask"
              role="img"
              aria-label="SHUBH Hotel"
            >
              <div
                className="menu__mark"
                data-module="reveal"
                data-duration="0.7"
                data-reveal="self"
                data-y="101%"
                data-fade="false"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.3"
                data-reverse-speed="7"
              />
            </div>
            <img
              className="menu__fence"
              src="/media/img/backgrounds/wooden-fence.webp"
              width="1440"
              height="483"
              alt=""
              loading="lazy"
              decoding="async"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="self"
              data-y="101%"
              data-fade="false"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.39"
              data-reverse-speed="7"
            />
          </div>
        </div>
        <div
          className="menu__panel menu__panel--contact"
          data-panel="contact"
          data-cue-source=""
          inert
        >
          <p className="menu__eyebrow t-base">
            <span
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.21"
              data-reverse-speed="7"
            >
              Let’s talk
            </span>
          </p>
          <div className="menu__cell menu__cell--left menu__cell--upper">
            <p
              className="menu__label t-sm"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.27"
              data-reverse-speed="7"
            >
              Contact
            </p>
            <a
              className="menu__contact-link t-base"
              href="mailto:shubhamsahane0718@gmail.com"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.3"
              data-reverse-speed="7"
            >
              stay@shubh.example
            </a>{" "}
          </div>
          <div className="menu__cell menu__cell--left menu__cell--lower">
            <p
              className="menu__label t-sm"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.33"
              data-reverse-speed="7"
            >
              Office
            </p>
            <p
              className="menu__based t-base"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="self"
              data-y="12"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.36"
              data-reverse-speed="7"
            >
              <a
                className="menu__contact-link"
                href="https://www.google.com/maps/search/?api=1&amp;query=Nashik%2C+Maharashtra%2C+India"
                target="_blank"
                rel="noopener noreferrer"
              >
                Nashik, Maharashtra, India
              </a>
            </p>{" "}
          </div>
          <div className="menu__cell menu__cell--right menu__cell--lower menu__legal">
            <a
              className="menu__contact-link t-base"
              href="/terms-conditions/"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.39"
              data-reverse-speed="7"
            >
              Terms &amp; Conditions
            </a>
            <a
              className="menu__contact-link t-base"
              href="/privacy-policy/"
              data-module="reveal"
              data-duration="0.7"
              data-reveal="lines"
              data-when="cue"
              data-cue="menu:0.5"
              data-delay="0.42"
              data-reverse-speed="7"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
      <div className="menu__nav-panel">
        <nav aria-label="Main">
          <ul className="menu__nav" data-ref="nav">
            <li>
              <a
                className="menu__link"
                href="/"
                data-preview="latest"
                data-module="reveal"
                data-duration="0.8"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.06"
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="menu__link"
                href="/about/"
                data-preview="about"
                data-module="reveal"
                data-duration="0.8"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.11"
              >
                About
              </a>
            </li>
            <li>
              <a
                className="menu__link"
                href="/projects/"
                data-preview="projects"
                data-module="reveal"
                data-duration="0.8"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.16"
              >
                Hotels
              </a>
            </li>
            <li>
              <a
                className="menu__link"
                href="/contact/"
                data-preview="contact"
                data-module="reveal"
                data-duration="0.8"
                data-when="cue"
                data-cue="menu:0.5"
                data-delay="0.2"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <hr className="menu__rule" aria-hidden="true" />
      </div>
    </div>
  );
}
