import React from "react";
function HeroStage() {
  return (
    <div
      className="hero-stage"
      data-module="hero-stage"
      data-theme="dark"
      data-video-seconds="11.958333"
    >
      <section className="hero" data-hero="">
        <div className="hero__clip">
          <div className="hero__media" data-entrance-frame="">
            <img
              src="/media/img/hero/hero-poster-1920.jpg"
              srcSet={
                "/media/img/hero/hero-poster-800.jpg   800w,\n                     /media/img/hero/hero-poster-1600.jpg 1600w,\n                     /media/img/hero/hero-poster-1920.jpg 1920w"
              }
              sizes="100vw"
              alt="A two-storey building of off-form concrete and vertical timber, its balconies planted, set among trees"
              width="1920"
              height="1080"
              fetchPriority="high"
              data-preload=""
            />
            <canvas
              className="hero__video"
              data-hero-video=""
              data-frames="/media/video/hero/v4/{s}/f_{i}.webp"
              data-frame-sets="1280,1600,1920"
              data-frames-low="/media/video/hero/v4/640/f_{i}.webp"
              data-frame-count="287"
              data-frames-phone="/media/video/hero/v3/phone/f_{i}.webp"
              data-frame-phone-crop="790 0 980 1440"
              data-mobile-frame-count="97"
              data-mobile-portrait-frames="/media/video/hero/mobile/portrait/f_{i}.webp"
              data-mobile-landscape-frames="/media/video/hero/mobile/landscape/f_{i}.webp"
              aria-hidden="true"
            />
          </div>
          <div
            className="hero__leaves"
            data-module="bush-hero"
            aria-hidden="true"
          />
          <div className="hero__scrim" aria-hidden="true" />
          <div className="hero__content" data-hero-content="">
            <h1 className="visually-hidden">SHUBH Hotel</h1>
            <div className="hero__mark-row" aria-hidden="true">
              <span className="hero__letter" style={{ "--gw": "4356" }}>
                <span className="hero__glyph" data-hero-letter="">
                  <img
                    src="/media/img/logo/shubh-wordmark.svg"
                    width="1000"
                    height="178"
                    alt=""
                  />
                </span>
              </span>
            </div>
            <div className="hero__foot">
              <a className="hero__scroll" href="#main-content">
                <span
                  className="t-base"
                  data-module="reveal"
                  data-when="load"
                  data-delay="0.3"
                >
                  Scroll
                </span>
                <span
                  className="hero__arrow-wrap"
                  data-module="reveal"
                  data-reveal="self"
                  data-when="load"
                  data-delay="0.4"
                  aria-hidden="true"
                >
                  <span className="scroll-cue">
                    <span className="scroll-cue__bar" />
                  </span>
                </span>
              </a>
            </div>
          </div>
          <div className="hero__frame hero__f2" aria-hidden="false">
            <div className="container container--bleed hero__f2-top">
              <h2 className="t-xl t-caps hero__f2-heading">
                Indian stays,
                <br className="hero__break" /> with a sense of place.
              </h2>
              <a className="hero__cta t-base" href="/about/">
                About Us{" "}
                <svg
                  className="hero__arrow"
                  viewBox="0 0 17 15"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0.5 7.5H16.5M9.5 14.5L16.5 7.5L9.5 0.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            <span className="hero__f2-line" aria-hidden="true" />
            <div className="container container--bleed hero__f2-cols">
              <p className="t-base hero__f2-body">
                SHUBH Hotel brings together boutique stays rooted in the places
                we call home. Our first hotels take their cues from Jaipur’s
                courtyards and Udaipur’s lakeside neighbourhoods.
              </p>
              <p className="t-base hero__f2-body">
                We make room for the small rituals of travel. A cup of masala
                chai in the courtyard, a shaded seat after a day outdoors and a
                meal that tells you something about where you are.
              </p>
              <p className="t-base hero__f2-body">
                Local materials, regional cooking and generous shared spaces
                shape each stay. Every hotel takes its own character from the
                people and neighbourhood around it.
              </p>
            </div>
          </div>
          <div className="hero__frame hero__f3" aria-hidden="false">
            <span className="hero__f3-line" aria-hidden="true" />
            <dl className="hero__stats">
              <div className="hero__stat">
                <dt className="t-xl t-caps">Rajasthan</dt>
                <dd className="t-base">
                  Our first stays
                  <br />
                  in Jaipur and
                  <br />
                  Udaipur
                </dd>
              </div>
              <div className="hero__stat">
                <dt className="t-xl t-caps">02</dt>
                <dd className="t-base">
                  Reservations
                  <br />
                  in development
                </dd>
              </div>
              <div className="hero__stat">
                <dt className="t-xl t-caps">Local</dt>
                <dd className="t-base">
                  Regional food and
                  <br />
                  Indian craftsmanship
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <img
          className="hero__trunk"
          src="/media/img/hero/front-tree.webp"
          alt=""
          width="670"
          height="2400"
          aria-hidden="true"
          decoding="async"
        />
      </section>
    </div>
  );
}

function Process() {
  return (
    <section
      className="section process"
      data-module="process"
      data-hero-next=""
      data-cue-source=""
      data-pin-container=""
    >
      <div className="process__intro">
        <div className="container">
          <h2
            className="process__title t-headline"
            data-module="reveal"
            data-when="cue"
            data-cue="wipe:0.5"
          >
            A stay rooted
            <br className="process__break" /> in its surroundings.
          </h2>
          <p
            className="process__kicker t-caps"
            data-module="reveal"
            data-when="cue"
            data-cue="wipe:0.85"
          >
            Our
            <br />
            process
          </p>
        </div>
      </div>
      <hr className="process__rule" data-ref="rule" aria-hidden="true" />
      <div className="process__body" data-ref="body">
        <div className="process__track" data-ref="track">
          <div className="process__post" aria-hidden="true">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet="/media/img/backgrounds/post-phone-bare.webp"
                width="342"
                height="5164"
              />
              <img
                className="process__post-bare"
                src="/media/img/backgrounds/jasmine-climbing-wooden-post-4.webp"
                width="218"
                height="1730"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div
              className="process__post-reveal"
              data-module="post-bloom"
              data-growth="/media/img/backgrounds/post-growth.png"
              data-growth-phone="/media/img/backgrounds/post-phone-growth.png"
            >
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/media/img/backgrounds/post-phone-vines.webp"
                  width="342"
                  height="5164"
                />
                <img
                  className="process__post-vines"
                  src="/media/img/backgrounds/jasmine-climbing-wooden-post-3.webp"
                  width="187"
                  height="1265"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
          <span className="process__line" data-ref="line" aria-hidden="true" />
          <ol className="process__steps">
            <li className="process__step">
              <span
                className="process__num"
                data-module="reveal"
                data-trigger=".process__step"
                aria-hidden="true"
              >
                01
              </span>
              <div className="process__copy">
                <h3
                  className="process__name t-normal"
                  data-module="reveal"
                  data-trigger=".process__step"
                  data-delay="0.12"
                >
                  Design
                </h3>
                <p
                  className="process__text t-base"
                  data-module="reveal"
                  data-reveal="lines"
                  data-trigger=".process__step"
                  data-delay="0.2"
                >
                  Shaded verandahs, open courtyards and natural materials make
                  our hotels feel at home in their surroundings. The details
                  take their cues from regional craft.
                </p>
              </div>
            </li>
            <li className="process__step">
              <span
                className="process__num"
                data-module="reveal"
                data-trigger=".process__step"
                aria-hidden="true"
              >
                02
              </span>
              <div className="process__copy">
                <h3
                  className="process__name t-normal"
                  data-module="reveal"
                  data-trigger=".process__step"
                  data-delay="0.12"
                >
                  Location
                </h3>
                <p
                  className="process__text t-base"
                  data-module="reveal"
                  data-reveal="lines"
                  data-trigger=".process__step"
                  data-delay="0.2"
                >
                  We choose neighbourhoods with a life of their own, close to
                  markets, places to eat and streets worth exploring on foot.
                </p>
              </div>
            </li>
            <li className="process__step">
              <span
                className="process__num"
                data-module="reveal"
                data-trigger=".process__step"
                aria-hidden="true"
              >
                03
              </span>
              <div className="process__copy">
                <h3
                  className="process__name t-normal"
                  data-module="reveal"
                  data-trigger=".process__step"
                  data-delay="0.12"
                >
                  Amenity
                </h3>
                <p
                  className="process__text t-base"
                  data-module="reveal"
                  data-reveal="lines"
                  data-trigger=".process__step"
                  data-delay="0.2"
                >
                  Courtyard seating, a café and quiet shared spaces give guests
                  a place to pause between outings.
                </p>
              </div>
            </li>
            <li className="process__step">
              <span
                className="process__num"
                data-module="reveal"
                data-trigger=".process__step"
                aria-hidden="true"
              >
                04
              </span>
              <div className="process__copy">
                <h3
                  className="process__name t-normal"
                  data-module="reveal"
                  data-trigger=".process__step"
                  data-delay="0.12"
                >
                  Community
                </h3>
                <p
                  className="process__text t-base"
                  data-module="reveal"
                  data-reveal="lines"
                  data-trigger=".process__step"
                  data-delay="0.2"
                >
                  We draw on the work of local makers and cooks. Guests can
                  explore nearby studios, shops and neighbourhood markets during
                  their stay.
                </p>
              </div>
            </li>
            <li className="process__step">
              <span
                className="process__num"
                data-module="reveal"
                data-trigger=".process__step"
                aria-hidden="true"
              >
                05
              </span>
              <div className="process__copy">
                <h3
                  className="process__name t-normal"
                  data-module="reveal"
                  data-trigger=".process__step"
                  data-delay="0.12"
                >
                  Deliver
                </h3>
                <p
                  className="process__text t-base"
                  data-module="reveal"
                  data-reveal="lines"
                  data-trigger=".process__step"
                  data-delay="0.2"
                >
                  A warm welcome, a well-kept room and thoughtful service are
                  the details we come back to at every hotel.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
      <hr className="process__rule" data-ref="rule" aria-hidden="true" />
    </section>
  );
}

function ProjectSlides() {
  return (
    <section
      className="projects-stage"
      data-module="ground projects"
      data-ground="dark"
      data-theme="dark"
      data-small-start="top bottom"
      data-small-end="top 70%"
      data-pin-container=""
      data-cue-source=""
      data-len-intro="1"
      data-len-grow="1.5"
      data-len-idle="0.6"
      data-len-carousel="1.5"
      data-len-transition="0.6"
      data-len-newsletter="3.2"
      aria-label="Our hotels"
    >
      <div className="projects__intro" data-ref="intro">
        <h2 className="projects__title" style={{ display: "contents" }}>
          <span className="projects__word" data-ref="wordL">
            Featured
          </span>
          <span
            className="projects__column"
            data-ref="column"
            aria-hidden="true"
          >
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-off-form-concrete-terrace-mountain-view-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-concrete-timber-planter-facade-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-timber-soffit-fern-planter-facade-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-design-led-industrial-trellis-walkway-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure
              className="projects__thumb projects__thumb--focus"
              data-ref="focus"
            >
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/granvia-aerial-dusk-1.webp"
                className="attachment-lv-wide size-lv-wide"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="auto"
                sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
                srcSet="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-sandstone-timber-entry-garden-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-off-form-concrete-balconies-trees-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-residential-timber-corner-window-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <figure className="projects__thumb">
              <img
                src="/media/img/thumbs/la-vida-group-off-form-concrete-terrace-mountain-view-480.webp"
                width="480"
                height="343"
                alt=""
                loading="lazy"
                data-warm=""
                decoding="async"
                fetchPriority="low"
              />
            </figure>
          </span>
          <span className="projects__word" data-ref="wordR">
            Hotels
          </span>
        </h2>
      </div>
      <div className="projects__fade" data-ref="fade" aria-hidden="true" />
      <div className="projects__track" data-ref="track">
        <div className="projects__slides" data-ref="slides">
          <article className="slide" data-project="" data-title="Kesar Haveli">
            <div className="slide__bg">
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/granvia-aerial-dusk-1.webp"
                className="attachment-lv-wide size-lv-wide"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="auto"
                sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
                srcSet="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
              />
            </div>
            <div className="slide__scrim" aria-hidden="true" />
            <div className="slide__blur" aria-hidden="true" />
            <div
              className="slide__gallery"
              aria-hidden="true"
              data-module="reel"
              data-track="self"
              data-pin="not all"
              data-hint-media="(max-width: 1023px)"
            >
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/granvia-aerial-dusk-1.webp"
                className="slide__lead"
                alt="Architectural concept render"
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                sizes="auto, 70vw"
                srcSet="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
              />{" "}
              <img
                width="1200"
                height="1789"
                src="/media/projects/2026/10/granvia-cafe-sign-1200x1789.webp"
                className="attachment-lv-medium size-lv-medium"
                alt="Architectural concept render"
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                srcSet="/media/projects/2026/10/granvia-cafe-sign-1200x1789.webp 1200w, /media/projects/2026/10/granvia-cafe-sign-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-sign-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-sign-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-sign-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-sign-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-sign.webp 1610w"
                sizes="auto, (max-width: 1200px) 100vw, 1200px"
              />
              <img
                width="1200"
                height="1789"
                src="/media/projects/2026/10/granvia-arch-door-1200x1789.webp"
                className="attachment-lv-medium size-lv-medium"
                alt="Architectural concept render"
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                srcSet="/media/projects/2026/10/granvia-arch-door-1200x1789.webp 1200w, /media/projects/2026/10/granvia-arch-door-201x300.webp 201w, /media/projects/2026/10/granvia-arch-door-687x1024.webp 687w, /media/projects/2026/10/granvia-arch-door-768x1145.webp 768w, /media/projects/2026/10/granvia-arch-door-1030x1536.webp 1030w, /media/projects/2026/10/granvia-arch-door-1374x2048.webp 1374w, /media/projects/2026/10/granvia-arch-door.webp 1610w"
                sizes="auto, (max-width: 1200px) 100vw, 1200px"
              />
              <img
                width="1200"
                height="670"
                src="/media/projects/2026/10/granvia-planter-wall-1200x670.webp"
                className="attachment-lv-medium size-lv-medium"
                alt="Architectural concept render"
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                srcSet="/media/projects/2026/10/granvia-planter-wall-1200x670.webp 1200w, /media/projects/2026/10/granvia-planter-wall-300x168.webp 300w, /media/projects/2026/10/granvia-planter-wall-1024x572.webp 1024w, /media/projects/2026/10/granvia-planter-wall-768x429.webp 768w, /media/projects/2026/10/granvia-planter-wall-1536x858.webp 1536w, /media/projects/2026/10/granvia-planter-wall-2048x1143.webp 2048w"
                sizes="auto, (max-width: 1200px) 100vw, 1200px"
              />
              <img
                width="1200"
                height="1789"
                src="/media/projects/2026/10/granvia-cafe-entry-1200x1789.webp"
                className="attachment-lv-medium size-lv-medium"
                alt="A couple and their dog at the café entry"
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                srcSet="/media/projects/2026/10/granvia-cafe-entry-1200x1789.webp 1200w, /media/projects/2026/10/granvia-cafe-entry-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-entry-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-entry-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-entry-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-entry-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-entry.webp 1610w"
                sizes="auto, (max-width: 1200px) 100vw, 1200px"
              />{" "}
            </div>
            <div className="slide__meta">
              <p
                className="slide__location t-base"
                data-module="reveal"
                data-reveal="lines"
                data-when="cue"
                data-cue="project-0:0.02"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.15"
              >
                Jaipur, Rajasthan
              </p>
              <h3
                className="slide__name t-5xl"
                data-module="reveal"
                data-reveal="chars"
                data-stagger="0.04"
                data-when="cue"
                data-cue="project-0:0.02"
                data-cue-media="(min-width: 1024px)"
              >
                Kesar Haveli
              </h3>
            </div>
            <a
              className="hero__cta slide__cta t-base"
              href="/projects/kesar-haveli/"
              data-transition-title="Kesar Haveli"
              data-transition-meta="Jaipur, Rajasthan"
            >
              <span
                data-module="reveal"
                data-when="cue"
                data-cue="project-0:0.02"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.3"
              >
                Explore Hotel
              </span>{" "}
              <span className="slide__arrow">
                <svg
                  className="hero__arrow"
                  viewBox="0 0 17 15"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0.5 7.5H16.5M9.5 14.5L16.5 7.5L9.5 0.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </article>
          <article
            className="slide"
            data-project=""
            data-coming-soon=""
            data-blur=""
            data-title="Neel Mahal"
          >
            <div className="slide__bg">
              <img
                width="2400"
                height="1290"
                src="/media/projects/2026/11/la-vida-group-escala-brisbane.webp"
                className="attachment-lv-wide size-lv-wide"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
                srcSet="/media/projects/2026/11/la-vida-group-escala-brisbane.webp 2400w, /media/projects/2026/11/la-vida-group-escala-brisbane-300x161.webp 300w, /media/projects/2026/11/la-vida-group-escala-brisbane-1024x550.webp 1024w, /media/projects/2026/11/la-vida-group-escala-brisbane-768x413.webp 768w, /media/projects/2026/11/la-vida-group-escala-brisbane-1536x826.webp 1536w, /media/projects/2026/11/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /media/projects/2026/11/la-vida-group-escala-brisbane-1200x645.webp 1200w"
              />
            </div>
            <div className="slide__scrim" aria-hidden="true" />
            <div className="slide__blur" aria-hidden="true" />
            <div className="slide__meta">
              <p
                className="slide__location t-base"
                data-module="reveal"
                data-reveal="lines"
                data-when="cue"
                data-cue="project-1:0.02"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.15"
              >
                Udaipur, Rajasthan
              </p>
              <h3
                className="slide__name t-5xl"
                data-module="reveal"
                data-reveal="chars"
                data-stagger="0.04"
                data-when="cue"
                data-cue="project-1:0.02"
                data-cue-media="(min-width: 1024px)"
              >
                Neel Mahal
              </h3>
            </div>
          </article>
          <article
            className="slide"
            data-project=""
            data-coming-soon=""
            data-blur=""
            data-title="Coming Soon"
          >
            <div className="slide__bg">
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp"
                className="attachment-lv-wide size-lv-wide"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="low"
                sizes="auto, (max-aspect-ratio: 16/9) 179vh, 100vw"
                srcSet="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
              />
            </div>
            <div className="slide__scrim" aria-hidden="true" />
            <div className="slide__blur" aria-hidden="true" />
            <div className="slide__meta">
              <p
                className="slide__location t-base"
                data-module="reveal"
                data-reveal="lines"
                data-when="cue"
                data-cue="project-2:0.02"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.15"
              >
                Project
              </p>
              <h3
                className="slide__name t-5xl"
                data-module="reveal"
                data-reveal="chars"
                data-stagger="0.04"
                data-when="cue"
                data-cue="project-2:0.02"
                data-cue-media="(min-width: 1024px)"
              >
                Coming Soon
              </h3>
            </div>
          </article>
          <nav className="projects__pager" data-ref="pager" aria-label="Hotels">
            <button
              className="pager__item"
              type="button"
              data-go="0"
              aria-label="Go to Kesar Haveli"
            >
              <span className="pager__track" aria-hidden="true">
                <span className="pager__fill" />
              </span>
              <span className="pager__num">01</span>
              <span className="pager__label" aria-hidden="true">
                Kesar Haveli
              </span>
            </button>
            <button
              className="pager__item"
              type="button"
              data-go="1"
              aria-label="Go to Neel Mahal"
            >
              <span className="pager__track" aria-hidden="true">
                <span className="pager__fill" />
              </span>
              <span className="pager__num">02</span>
              <span className="pager__label" aria-hidden="true">
                Neel Mahal
              </span>
            </button>
            <button
              className="pager__item"
              type="button"
              data-go="2"
              aria-label="Go to Coming Soon"
            >
              <span className="pager__track" aria-hidden="true">
                <span className="pager__fill" />
              </span>
              <span className="pager__num">03</span>
              <span className="pager__label" aria-hidden="true">
                Coming Soon
              </span>
            </button>
          </nav>
        </div>
        <div
          className="newsletter"
          data-ref="newsletter"
          data-ground-split="(max-width: 1023px)"
          data-module="ground vine-sway"
          data-ground="light"
          data-media="(max-width: 1023px)"
          data-start="top top"
          data-end="top -1px"
        >
          <div
            className="newsletter__vines"
            data-ref="vines"
            aria-hidden="true"
          >
            <img
              src="/media/img/newsletter/top-vines-2-2400.webp"
              srcSet="/media/img/newsletter/top-vines-2-2400.webp 2400w, /media/img/newsletter/top-vines-2-4000.webp 4000w"
              sizes="(max-width: 1023px) 356vw, 140vw"
              alt=""
              width="2400"
              height="310"
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
            <img
              src="/media/img/newsletter/top-vines-2-2400.webp"
              srcSet="/media/img/newsletter/top-vines-2-2400.webp 2400w, /media/img/newsletter/top-vines-2-4000.webp 4000w"
              sizes="(max-width: 1023px) 356vw, 140vw"
              alt=""
              width="2400"
              height="310"
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
            <img
              src="/media/img/newsletter/top-vines-2-2400.webp"
              srcSet="/media/img/newsletter/top-vines-2-2400.webp 2400w, /media/img/newsletter/top-vines-2-4000.webp 4000w"
              sizes="(max-width: 1023px) 356vw, 140vw"
              alt=""
              width="2400"
              height="310"
              loading="lazy"
              data-warm=""
              decoding="async"
              fetchPriority="low"
            />
          </div>
          <div className="newsletter__panel newsletter__panel--intro">
            <div className="newsletter__copy" data-ref="copyA">
              <h2
                className="newsletter__heading t-2xl"
                data-ref="headA"
                data-module="reveal"
                data-when="cue"
                data-cue="newsletter:0.3"
                data-cue-media="(min-width: 1024px)"
              >
                More stays
                <br />
                are on the way.
              </h2>
              <p
                className="newsletter__body t-base"
                data-ref="bodyA"
                data-module="reveal"
                data-reveal="lines"
                data-when="cue"
                data-cue="newsletter:0.3"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.25"
              >
                Our first two hotels are taking shape in Rajasthan. Sign up for
                opening dates and news from Jaipur and Udaipur.
              </p>
            </div>
          </div>
          <div className="newsletter__panel newsletter__panel--form">
            <div
              className="newsletter__copy"
              data-ref="copyB"
              data-module="register-form"
              data-msg-invalid="Please enter a valid email address."
              data-msg-success="Thanks for trying the sign-up form. This preview does not store your email."
              data-msg-error="Something went wrong on our side. Please try again in a moment."
            >
              <h2
                className="newsletter__heading t-2xl"
                data-ref="headB"
                data-module="reveal"
                data-when="cue"
                data-cue="newsletter:0.78"
                data-cue-media="(min-width: 1024px)"
              >
                Be notified first
              </h2>
              <form
                data-hs-do-not-collect="true"
                className="newsletter__form"
                data-ref="formB"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
                data-when="cue"
                data-cue="newsletter:0.78"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.25"
                action="#"
                method="post"
                noValidate
              >
                <input type="hidden" name="enquiry_type" value="signup" />
                <input type="hidden" name="form" value="home" />
                <div className="enquiry__trap" aria-hidden="true">
                  <label>
                    Leave this empty{" "}
                    <input
                      type="text"
                      name="website"
                      tabIndex="-1"
                      autoComplete="off"
                    />
                  </label>
                </div>
                <label className="visually-hidden" htmlFor="nl-email">
                  Email
                </label>
                <input
                  className="newsletter__input"
                  id="nl-email"
                  type="email"
                  name="email"
                  placeholder="Email address"
                  autoComplete="email"
                  required
                  aria-describedby="nl-status"
                />
                <button
                  className="newsletter__button"
                  type="submit"
                  data-label="Register"
                >
                  Register
                </button>
              </form>
              <p
                className="register__status"
                id="nl-status"
                data-ref="status"
                role="status"
                aria-live="polite"
              />
              <p
                className="newsletter__body t-base"
                data-ref="bodyB"
                data-module="reveal"
                data-reveal="lines"
                data-when="cue"
                data-cue="newsletter:0.78"
                data-cue-media="(min-width: 1024px)"
                data-delay="0.4"
              >
                Sign up for hotel openings and updates from SHUBH Hotel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className="featured" aria-labelledby="featured-title">
      <div className="featured__media" data-module="parallax" data-speed="0.06">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet="/media/img/featured/granvia-cafe-portrait-800.webp 800w, /media/img/featured/granvia-cafe-portrait-1342.webp 1342w"
            sizes="100vw"
          />
          <img
            src="/media/img/featured/granvia-street-1600.webp"
            srcSet="/media/img/featured/granvia-street-1000.webp 1000w, /media/img/featured/granvia-street-1600.webp 1600w"
            sizes="45vw"
            alt="Architectural concept render"
            width="1600"
            height="2572"
            loading="lazy"
            data-warm=""
            decoding="async"
            fetchPriority="low"
            data-module="parallax"
            data-speed="0.35"
            data-scale="1.45"
          />
        </picture>
      </div>
      <div className="container featured__grid">
        <div className="featured__content">
          <div
            className="featured__pub"
            data-module="parallax"
            data-speed="-0.10"
          >
            <p
              className="featured__kicker t-xl"
              id="featured-title"
              data-module="reveal"
            >
              A closer look
            </p>
            <div
              className="featured__badge"
              data-module="reveal"
              data-reveal="self"
              data-y="16"
            >
              <span className="t-xl">Kesar Haveli</span>
            </div>
          </div>
          <div
            className="featured__story"
            data-module="parallax"
            data-speed="-0.14"
          >
            <h2 className="featured__headline t-3xl" data-module="reveal">
              A courtyard stay
              <br />
              in the heart
              <br />
              of the Pink City
              <br />
              in Rajasthan.
            </h2>
            <a className="hero__cta t-base" href="/projects/kesar-haveli/">
              <span data-module="reveal" data-delay="0.3">
                Explore Kesar Haveli
              </span>{" "}
              <span
                className="slide__arrow"
                data-module="reveal"
                data-reveal="self"
                data-y="10"
                data-delay="0.5"
              >
                <svg
                  className="hero__arrow"
                  viewBox="0 0 17 15"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0.5 7.5H16.5M9.5 14.5L16.5 7.5L9.5 0.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <hr className="featured__rule" aria-hidden="true" />
      <div className="container featured__grid">
        <p
          className="featured__meta t-base"
          data-module="reveal"
          data-reveal="lines"
        >
          Jaipur, Rajasthan · Concept imagery
        </p>
      </div>
    </section>
  );
}

function Teams() {
  return (
    <section
      className="teams"
      data-module="teams"
      data-theme="dark"
      aria-labelledby="teams-title"
    >
      <div className="teams__media" aria-hidden="true">
        <div className="teams__pic" data-ref="pic">
          <img
            src="/media/img/teams/balcony-1800.webp"
            srcSet="/media/img/teams/balcony-1200.webp 1200w, /media/img/teams/balcony-1800.webp 1800w"
            sizes="100vw"
            alt=""
            width="1800"
            height="2026"
            loading="lazy"
            data-warm=""
            decoding="async"
            fetchPriority="low"
          />
        </div>
      </div>
      <div className="container teams__body">
        <div className="teams__row" data-module="parallax" data-speed="-0.06">
          <h2
            className="teams__heading t-2xl"
            id="teams-title"
            data-module="reveal"
          >
            A stay shaped
            <br />
            by local craft.
          </h2>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.25"
          >
            From woven textiles to carved timber and regional cooking, the
            things guests see and use tell the story of where they are staying.
          </p>
        </div>
      </div>
      <hr className="teams__rule" aria-hidden="true" />
      <div className="container teams__body">
        <p
          className="teams__label t-base"
          data-module="reveal"
          data-reveal="lines"
        >
          Details of the stay
        </p>
        <ul className="teams__grid" data-ref="grid">
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Sandstone</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Handwoven textiles</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Carved timber</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Shaded courtyards</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Jali screens</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Terracotta</span>
            </div>
          </li>
          <li className="team">
            <div className="team__logo">
              <span className="t-base">Regional menus</span>
            </div>
          </li>
        </ul>
        <div className="teams__pool" data-ref="pool" hidden>
          <span className="t-base">Masala chai</span>
          <span className="t-base">Seasonal produce</span>
          <span className="t-base">Local markets</span>
          <span className="t-base">Planted terraces</span>
          <span className="t-base">Guest rooms</span>
          <span className="t-base">Verandahs</span>
          <span className="t-base">Courtyard café</span>
          <span className="t-base">Neighbourhood walks</span>
          <span className="t-base">Indian craft</span>
          <span className="t-base">Jaipur</span>
          <span className="t-base">Udaipur</span>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main">
      <HeroStage />
      <Process />
      <ProjectSlides />
      <Featured />
      <Teams />
    </main>
  );
}
