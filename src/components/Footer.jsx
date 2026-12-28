import React from "react";
export default function Footer() {
  return (
    <footer
      className="footer"
      data-module="footer"
      data-theme="dark"
      data-image-lag="0.6"
      data-content-lag="0.35"
      data-image-parallax="0.15"
      data-mouse-x="40"
      data-mouse-y="30"
    >
      <div className="footer__stage">
        <div className="footer__bg" data-ref="bg" aria-hidden="true">
          <img
            className="footer__img"
            src="/media/img/footer/footer-background-2400.webp"
            srcSet="/media/img/footer/footer-background-1400.webp 1400w, /media/img/footer/footer-background-2400.webp 2400w"
            sizes="100vw"
            alt=""
            loading="lazy"
            data-warm-near=""
            decoding="async"
            fetchPriority="low"
          />
        </div>
        <div className="footer__veil" data-ref="veil" aria-hidden="true" />
        <div className="footer__body" data-ref="body">
          <div className="container container--bleed footer__content">
            <div className="footer__main">
              <div className="footer__left">
                <div className="footer__cols">
                  <nav className="footer__group" aria-label="Footer">
                    <p className="footer__label">Navigation</p>
                    <ul className="footer__list">
                      <li>
                        <a className="footer__link" href="/">
                          Home
                        </a>
                      </li>
                      <li>
                        <a className="footer__link" href="/about/">
                          About
                        </a>
                      </li>
                      <li>
                        <a className="footer__link" href="/projects/">
                          Hotels
                        </a>
                      </li>
                      <li>
                        <a className="footer__link" href="/contact/">
                          Contact
                        </a>
                      </li>
                    </ul>
                  </nav>
                  <div className="footer__group">
                    <p className="footer__label">Hotels</p>
                    <ul className="footer__list" data-ref="projects">
                      <li>
                        <a
                          className="footer__link"
                          href="/projects/aruz-palace/"
                          data-image="/media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp"
                          data-srcset="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
                          data-location="Nashik, Maharashtra"
                          data-latest=""
                        >
                          Aruz palace
                        </a>
                      </li>
                      <li>
                        <span
                          className="footer__item"
                          data-image="/media/projects/2026/11/la-vida-group-escala-brisbane-768x413.webp"
                          data-srcset="/media/projects/2026/11/la-vida-group-escala-brisbane.webp 2400w, /media/projects/2026/11/la-vida-group-escala-brisbane-300x161.webp 300w, /media/projects/2026/11/la-vida-group-escala-brisbane-1024x550.webp 1024w, /media/projects/2026/11/la-vida-group-escala-brisbane-768x413.webp 768w, /media/projects/2026/11/la-vida-group-escala-brisbane-1536x826.webp 1536w, /media/projects/2026/11/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /media/projects/2026/11/la-vida-group-escala-brisbane-1200x645.webp 1200w"
                          data-location="Akole, Maharashtra"
                          data-blur=""
                        >
                          shubh palace
                        </span>
                      </li>
                      <li>
                        <span
                          className="footer__item"
                          data-image="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp"
                          data-srcset="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
                          data-location=""
                          data-blur=""
                        >
                          Coming soon
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="footer__group footer__latest">
                <p className="footer__label">Featured hotel</p>
                <div className="footer__preview" data-ref="preview" />
              </div>
              <div className="footer__contact">
                <p className="footer__label">Contact</p>
                <a className="footer__link" href="mailto:shubhamsahane0718@gmail.com">
                  stay@shubh.example
                </a>{" "}
                <hr className="footer__hr" />
                <p className="footer__label">Office</p>
                <p className="footer__blurb t-base">
                  <a
                    className="footer__link"
                    href="https://www.google.com/maps/search/?api=1&amp;query=Nashik%2C+Maharashtra%2C+India"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Nashik, Maharashtra, India
                  </a>
                </p>{" "}
              </div>
            </div>
            <div className="footer__legal">
              <a className="footer__link" href="/privacy-policy/">
                Privacy Policy
              </a>
              <p>
                © <span data-ref="year">2026</span> SHUBH Hotel.{" "}
              </p>
              <a className="footer__link" href="/terms-conditions/">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
          <hr className="footer__rule" />
          <div className="container container--bleed footer__mark">
            <div className="footer__brand">
              <div
                className="footer__wordmark"
                role="img"
                aria-label="SHUBH Hotel"
              >
                <canvas
                  className="footer__dapple"
                  data-module="tree-shadow"
                  data-ground-t="0"
                  data-watch="parent"
                  aria-hidden="true"
                  data-settings={
                    '{"seed":7,"leaves":0.75,"twigs":0.5,"leafSize":1.2,"light":{"colA":"#CDC2B6","colB":"#B3A697","grad":0.5,"gradAngle":0,"opacity":0.9},"blur":2.25,"blurDepth":1.2,"shimmer":0.25,"edge":0.06,"grain":0,"fade":0,"fadeAngle":270,"loop":13,"wind":1.82,"gust":0.05,"desktop":[{"x":0.15,"y":0.55,"size":2.59,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.9},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"tablet":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}],"mobile":[{"x":0.1,"y":0.55,"size":3.2,"rot":15,"cell":0,"phase":0.4,"sway":0.05,"bend":0.1,"depth":0.2,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.38,"y":0.3,"size":2.9,"rot":200,"cell":1,"phase":2.1,"sway":0.05,"bend":0.14,"depth":0.5,"flip":1,"opacity":0.85,"blurOff":0.6},{"x":0.64,"y":0.75,"size":3,"rot":-30,"cell":2,"phase":3.6,"sway":0.05,"bend":0.1,"depth":0.3,"flip":0,"opacity":0.85,"blurOff":0.3},{"x":0.9,"y":0.4,"size":3.4,"rot":160,"cell":4,"phase":5,"sway":0.05,"bend":0.12,"depth":0.6,"flip":1,"opacity":0.85,"blurOff":0.8}]}'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
