import React from "react";
function ProjectHero() {
  return (
    <section
      className="phero"
      data-module="sketch-reveal"
      data-cue-source=""
      data-nav-tone="dark"
      aria-labelledby="project-title"
    >
      <div className="phero__media">
        <div
          className="phero__drift"
          data-module="parallax"
          data-speed="1"
          data-rest="top"
        >
          <picture className="phero__picture">
            <source
              media="(max-width: 767px)"
              srcSet="/media/projects/2026/10/granvia-hero-mobile.webp 1125w, /media/projects/2026/10/granvia-hero-mobile-169x300.webp 169w, /media/projects/2026/10/granvia-hero-mobile-576x1024.webp 576w, /media/projects/2026/10/granvia-hero-mobile-768x1365.webp 768w, /media/projects/2026/10/granvia-hero-mobile-864x1536.webp 864w"
              sizes="100vw"
            />
            <img
              width="2000"
              height="1125"
              src="/media/projects/2026/10/granvia-hero.webp"
              className="phero__photo"
              alt="Architectural concept render"
              data-ref="photo"
              decoding="async"
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              srcSet="/media/projects/2026/10/granvia-hero.webp 2000w, /media/projects/2026/10/granvia-hero-300x169.webp 300w, /media/projects/2026/10/granvia-hero-1024x576.webp 1024w, /media/projects/2026/10/granvia-hero-768x432.webp 768w, /media/projects/2026/10/granvia-hero-1536x864.webp 1536w, /media/projects/2026/10/granvia-hero-1200x675.webp 1200w"
            />
          </picture>{" "}
          <svg
            className="phero__sketch"
            data-ref="sketch"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            data-mobile-src="/media/projects/2026/10/granvia-hero-mobile-sketch.webp"
            data-mobile-width="1125"
            data-mobile-height="2000"
          >
            <defs>
              <filter
                id="phero-pencil"
                x="0"
                y="0"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feColorMatrix
                  in="SourceGraphic"
                  type="saturate"
                  values="0"
                  result="grey"
                />
                <feGaussianBlur in="grey" stdDeviation="1.4" result="smooth" />
                <feConvolveMatrix
                  in="smooth"
                  order="3"
                  kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1"
                  preserveAlpha="true"
                  result="edges"
                />
                <feColorMatrix
                  in="edges"
                  type="matrix"
                  values="-3 0 0 0 1  -3 0 0 0 1  -3 0 0 0 1  0 0 0 1 0"
                  result="lines"
                />
                <feComponentTransfer in="grey" result="wash">
                  <feFuncR type="linear" slope="0.35" intercept="0.62" />
                  <feFuncG type="linear" slope="0.35" intercept="0.59" />
                  <feFuncB type="linear" slope="0.35" intercept="0.53" />
                </feComponentTransfer>
                <feBlend in="lines" in2="wash" mode="multiply" />
              </filter>
              <filter
                id="phero-soft"
                filterUnits="userSpaceOnUse"
                x="-120"
                y="-120"
                width="1680"
                height="1050"
                colorInterpolationFilters="sRGB"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.012 0.05"
                  numOctaves="3"
                  seed="7"
                  result="grain"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="grain"
                  scale="70"
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="torn"
                />
                <feGaussianBlur in="torn" stdDeviation="1.2" />
              </filter>
              <mask
                id="phero-erase"
                data-ref="mask"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1440"
                height="810"
              >
                <rect width="1440" height="810" fill="#fff" />
                <path
                  data-ref="eraser"
                  filter="url(#phero-soft)"
                  fill="none"
                  stroke="#000"
                  strokeWidth="250"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M1 -170 L-170 134 L-170 471 L190 -170 L380 -170 L-170 808 L-77 980 L570 -170 L759 -170 L112 980 L302 980 L949 -170 L1138 -170 L491 980 L681 980 L1328 -170 L1517 -170 L870 980 L1060 980 L1610 2 L1610 339 L1250 980 L1439 980 L1610 676"
                />
              </mask>
            </defs>
            <image
              data-ref="drawing"
              href="/media/projects/2026/10/granvia-hero-sketch.webp"
              width="1440"
              height="810"
              preserveAspectRatio="xMidYMid slice"
              mask="url(#phero-erase)"
            />
          </svg>
        </div>
      </div>
      <div className="phero__dock" data-module="dock" data-until=".reel">
        <div
          className="phero__bar"
          data-module="reveal"
          data-reveal="self"
          data-y="16"
          data-when="cue"
          data-cue="sketch:0.6"
          data-delay="0.35"
        >
          <button
            className="phero__link footer__link"
            type="button"
            data-module="dialog-trigger"
            aria-haspopup="dialog"
            aria-controls="register-interest"
            data-context="kesar-haveli"
            data-context-title="Kesar Haveli"
          >
            Register Interest
          </button>
        </div>
      </div>
      <div
        className="phero__foot"
        data-module="parallax"
        data-trigger=".phero"
        data-rest="top"
        data-speed="0.3"
      >
        <p
          className="phero__status status t-base t-title"
          data-status="pre-construction"
        >
          <span
            className="phero__ring"
            data-module="reveal"
            data-reveal="self"
            data-y="8"
            data-when="cue"
            data-cue="sketch:0.7"
          >
            <svg
              className="status__icon"
              viewBox="0 0 14 14"
              aria-hidden="true"
            >
              <circle
                className="status__track"
                cx="7"
                cy="7"
                r="6"
                pathLength="100"
              />
              <circle
                className="status__arc"
                cx="7"
                cy="7"
                r="6"
                pathLength="100"
              />
            </svg>
          </span>
          <span
            data-module="reveal"
            data-reveal="lines"
            data-when="cue"
            data-cue="sketch:0.7"
          >
            In development
          </span>
        </p>
        <div className="phero__title">
          <p
            className="phero__place t-base"
            data-module="reveal"
            data-reveal="lines"
            data-when="cue"
            data-cue="sketch:0.6"
          >
            Jaipur, Rajasthan
          </p>
          <h1
            className="phero__name t-3xl"
            id="project-title"
            data-module="reveal"
            data-reveal="chars"
            data-stagger="0.04"
            data-when="cue"
            data-cue="sketch:0.6"
            data-delay="0.1"
          >
            Kesar Haveli
          </h1>
        </div>
        <p
          className="phero__num t-base"
          data-module="reveal"
          data-reveal="lines"
          data-when="cue"
          data-cue="sketch:0.7"
        >
          01
        </p>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section
      className="poverview on-light"
      data-module="handoff"
      data-blur=".phero"
      data-start="top 75%"
      data-end="top 10%"
      aria-labelledby="overview-title"
    >
      <div className="container container--bleed poverview__grid">
        <div className="poverview__copy">
          <h2
            className="label-caps t-base"
            id="overview-title"
            data-module="reveal"
            data-reveal="lines"
          >
            Overview
          </h2>
          <div className="poverview__text t-base">
            <p data-module="reveal" data-reveal="lines" data-delay="0.15">
              Kesar Haveli is a boutique hotel concept for Jaipur, with shaded
              courtyards and a café inspired by Rajasthan’s food traditions.
            </p>
            <p data-module="reveal" data-reveal="lines" data-delay="0.25">
              Arched entrances and planted terraces lead to quiet places to sit.
              The hotel takes its cues from Jaipur’s courtyard homes and
              sandstone streets.
            </p>
            <p
              className="wp-block-paragraph"
              data-module="reveal"
              data-reveal="lines"
              data-delay="0.35"
            />
          </div>
        </div>
        <table className="specs" data-module="hold-hover" data-items="tbody tr">
          <caption className="visually-hidden">
            Kesar Haveli at a glance
          </caption>
          <tbody>
            <tr className="is-lit">
              <th scope="row">Location</th>
              <td>Jaipur, Rajasthan</td>
            </tr>
            <tr>
              <th scope="row">Setting</th>
              <td>Courtyard hotel</td>
            </tr>
            <tr>
              <th scope="row">Development</th>
              <td>Boutique hotel</td>
            </tr>
            <tr>
              <th scope="row">Status</th>
              <td>In development</td>
            </tr>
            <tr>
              <th scope="row">Reservations</th>
              <td>Opening updates by email</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Collage() {
  return (
    <section
      className="collage"
      data-module="collage"
      data-pin-container=""
      aria-label="Kesar Haveli gallery"
    >
      <figure className="collage__item collage__item--1" data-ref="main">
        <img
          width="1610"
          height="2400"
          src="/media/projects/2026/10/granvia-cafe-interior.webp"
          className="attachment-full size-full"
          alt="Architectural concept render"
          loading="eager"
          decoding="async"
          sizes="100vw"
          srcSet="/media/projects/2026/10/granvia-cafe-interior.webp 1610w, /media/projects/2026/10/granvia-cafe-interior-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-interior-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-interior-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-interior-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-interior-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-interior-1200x1789.webp 1200w"
        />
      </figure>
      <figure className="collage__item collage__item--2">
        <div
          className="collage__drift"
          data-module="parallax"
          data-speed="0.12"
          data-phone="0.6"
        >
          <div className="collage__frame">
            <img
              width="1610"
              height="2400"
              src="/media/projects/2026/10/granvia-cafe-sign.webp"
              className="attachment-full size-full"
              alt="Architectural concept render"
              loading="eager"
              fetchPriority="low"
              decoding="async"
              sizes="(max-width: 1023px) 50vw, 40vw"
              data-module="parallax"
              data-speed="-0.14"
              data-scale="1.4"
              data-phone="0.8"
              srcSet="/media/projects/2026/10/granvia-cafe-sign.webp 1610w, /media/projects/2026/10/granvia-cafe-sign-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-sign-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-sign-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-sign-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-sign-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-sign-1200x1789.webp 1200w"
            />
          </div>
        </div>
      </figure>
      <figure className="collage__item collage__item--3">
        <div
          className="collage__drift"
          data-module="parallax"
          data-speed="0.2"
          data-phone="0.6"
        >
          <div className="collage__frame">
            <img
              width="1610"
              height="2400"
              src="/media/projects/2026/10/granvia-arch-door.webp"
              className="attachment-full size-full"
              alt="Architectural concept render"
              loading="eager"
              fetchPriority="low"
              decoding="async"
              sizes="(max-width: 1023px) 50vw, 40vw"
              data-module="parallax"
              data-speed="-0.14"
              data-scale="1.4"
              data-phone="0.8"
              srcSet="/media/projects/2026/10/granvia-arch-door.webp 1610w, /media/projects/2026/10/granvia-arch-door-201x300.webp 201w, /media/projects/2026/10/granvia-arch-door-687x1024.webp 687w, /media/projects/2026/10/granvia-arch-door-768x1145.webp 768w, /media/projects/2026/10/granvia-arch-door-1030x1536.webp 1030w, /media/projects/2026/10/granvia-arch-door-1374x2048.webp 1374w, /media/projects/2026/10/granvia-arch-door-1200x1789.webp 1200w"
            />
          </div>
          <img
            className="collage__panel collage__panel--right"
            src="/media/img/project/greenery-panel-right.webp"
            width="212"
            height="769"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
      </figure>
      <figure className="collage__item collage__item--4">
        <div
          className="collage__drift"
          data-module="parallax"
          data-speed="0.08"
          data-phone="0.6"
        >
          <div className="collage__frame">
            <img
              width="2400"
              height="1340"
              src="/media/projects/2026/10/granvia-planter-wall.webp"
              className="attachment-full size-full"
              alt="Architectural concept render"
              loading="eager"
              fetchPriority="low"
              decoding="async"
              sizes="(max-width: 1023px) 50vw, 40vw"
              data-module="parallax"
              data-speed="-0.14"
              data-scale="1.4"
              data-phone="0.8"
              srcSet="/media/projects/2026/10/granvia-planter-wall.webp 2400w, /media/projects/2026/10/granvia-planter-wall-300x168.webp 300w, /media/projects/2026/10/granvia-planter-wall-1024x572.webp 1024w, /media/projects/2026/10/granvia-planter-wall-768x429.webp 768w, /media/projects/2026/10/granvia-planter-wall-1536x858.webp 1536w, /media/projects/2026/10/granvia-planter-wall-2048x1143.webp 2048w, /media/projects/2026/10/granvia-planter-wall-1200x670.webp 1200w"
            />
          </div>
          <img
            className="collage__panel collage__panel--left"
            src="/media/img/project/greenery-panel-left.webp"
            width="212"
            height="769"
            alt=""
            fetchPriority="low"
            decoding="async"
          />
        </div>
      </figure>
    </section>
  );
}

function ProjectDetails() {
  return (
    <div
      className="pdark"
      data-module="ground"
      data-ground="dark"
      data-media="not all"
      data-ground-split="(max-width: 1023px)"
      data-ground-split-t="1"
    >
      <span className="pdark__tone" data-nav-tone="dark" aria-hidden="true" />
      <section
        className="approach on-dark"
        data-module="ground"
        data-ground="dark"
        data-start="top 120%"
        data-end="top 110%"
        data-media="(min-width: 1024px)"
        aria-label="The approach"
      >
        <div className="container approach__head">
          <h2
            className="label-caps t-base"
            data-module="reveal"
            data-reveal="lines"
          >
            The approach
          </h2>
          <p
            className="approach__sub t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.1"
          >
            A New Expression of Hospitality.
          </p>
        </div>
        <hr className="about-rule" aria-hidden="true" />
        <div className="container approach__body">
          <div className="approach__text t-base">
            <p data-module="reveal" data-reveal="lines" data-delay="0.15">
              The courtyard is the centre of Kesar Haveli. It gives guests a
              place for tea, a break from the afternoon heat and a quiet moment
              between visits to the city.
            </p>
            <p data-module="reveal" data-reveal="lines" data-delay="0.25">
              Planting, shaded walkways and warm finishes connect the rooms and
              shared spaces.
            </p>
          </div>
        </div>
        <div
          className="reel"
          data-module="reel"
          aria-label="Kesar Haveli images"
        >
          <ul className="reel__track" data-ref="track">
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-cafe-interior.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-cafe-interior.webp 1610w, /media/projects/2026/10/granvia-cafe-interior-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-interior-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-interior-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-interior-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-interior-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-interior-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-cafe-sign.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-cafe-sign.webp 1610w, /media/projects/2026/10/granvia-cafe-sign-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-sign-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-sign-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-sign-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-sign-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-sign-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-arch-door.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-arch-door.webp 1610w, /media/projects/2026/10/granvia-arch-door-201x300.webp 201w, /media/projects/2026/10/granvia-arch-door-687x1024.webp 687w, /media/projects/2026/10/granvia-arch-door-768x1145.webp 768w, /media/projects/2026/10/granvia-arch-door-1030x1536.webp 1030w, /media/projects/2026/10/granvia-arch-door-1374x2048.webp 1374w, /media/projects/2026/10/granvia-arch-door-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="2400"
                height="1340"
                src="/media/projects/2026/10/granvia-planter-wall.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-planter-wall.webp 2400w, /media/projects/2026/10/granvia-planter-wall-300x168.webp 300w, /media/projects/2026/10/granvia-planter-wall-1024x572.webp 1024w, /media/projects/2026/10/granvia-planter-wall-768x429.webp 768w, /media/projects/2026/10/granvia-planter-wall-1536x858.webp 1536w, /media/projects/2026/10/granvia-planter-wall-2048x1143.webp 2048w, /media/projects/2026/10/granvia-planter-wall-1200x670.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-cafe-entry.webp"
                className="attachment-full size-full"
                alt="A couple and their dog at the café entry"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-cafe-entry.webp 1610w, /media/projects/2026/10/granvia-cafe-entry-201x300.webp 201w, /media/projects/2026/10/granvia-cafe-entry-687x1024.webp 687w, /media/projects/2026/10/granvia-cafe-entry-768x1145.webp 768w, /media/projects/2026/10/granvia-cafe-entry-1030x1536.webp 1030w, /media/projects/2026/10/granvia-cafe-entry-1374x2048.webp 1374w, /media/projects/2026/10/granvia-cafe-entry-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-entry-sign.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-entry-sign.webp 1610w, /media/projects/2026/10/granvia-entry-sign-201x300.webp 201w, /media/projects/2026/10/granvia-entry-sign-687x1024.webp 687w, /media/projects/2026/10/granvia-entry-sign-768x1145.webp 768w, /media/projects/2026/10/granvia-entry-sign-1030x1536.webp 1030w, /media/projects/2026/10/granvia-entry-sign-1374x2048.webp 1374w, /media/projects/2026/10/granvia-entry-sign-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-arch-doors.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-arch-doors.webp 1610w, /media/projects/2026/10/granvia-arch-doors-201x300.webp 201w, /media/projects/2026/10/granvia-arch-doors-687x1024.webp 687w, /media/projects/2026/10/granvia-arch-doors-768x1145.webp 768w, /media/projects/2026/10/granvia-arch-doors-1030x1536.webp 1030w, /media/projects/2026/10/granvia-arch-doors-1374x2048.webp 1374w, /media/projects/2026/10/granvia-arch-doors-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1610"
                height="2400"
                src="/media/projects/2026/10/granvia-arch-window-door.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-arch-window-door.webp 1610w, /media/projects/2026/10/granvia-arch-window-door-201x300.webp 201w, /media/projects/2026/10/granvia-arch-window-door-687x1024.webp 687w, /media/projects/2026/10/granvia-arch-window-door-768x1145.webp 768w, /media/projects/2026/10/granvia-arch-window-door-1030x1536.webp 1030w, /media/projects/2026/10/granvia-arch-window-door-1374x2048.webp 1374w, /media/projects/2026/10/granvia-arch-window-door-1200x1789.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="2400"
                height="1340"
                src="/media/projects/2026/10/granvia-cafe-counter.webp"
                className="attachment-full size-full"
                alt="The café counter with the garden behind"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-cafe-counter.webp 2400w, /media/projects/2026/10/granvia-cafe-counter-300x168.webp 300w, /media/projects/2026/10/granvia-cafe-counter-1024x572.webp 1024w, /media/projects/2026/10/granvia-cafe-counter-768x429.webp 768w, /media/projects/2026/10/granvia-cafe-counter-1536x858.webp 1536w, /media/projects/2026/10/granvia-cafe-counter-2048x1143.webp 2048w, /media/projects/2026/10/granvia-cafe-counter-1200x670.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1933"
                height="2400"
                src="/media/projects/2026/10/granvia-unit-trade.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-unit-trade.webp 1933w, /media/projects/2026/10/granvia-unit-trade-242x300.webp 242w, /media/projects/2026/10/granvia-unit-trade-825x1024.webp 825w, /media/projects/2026/10/granvia-unit-trade-768x954.webp 768w, /media/projects/2026/10/granvia-unit-trade-1237x1536.webp 1237w, /media/projects/2026/10/granvia-unit-trade-1649x2048.webp 1649w, /media/projects/2026/10/granvia-unit-trade-1200x1490.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="2400"
                height="1610"
                src="/media/projects/2026/10/granvia-unit-ecommerce.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-unit-ecommerce.webp 2400w, /media/projects/2026/10/granvia-unit-ecommerce-300x201.webp 300w, /media/projects/2026/10/granvia-unit-ecommerce-1024x687.webp 1024w, /media/projects/2026/10/granvia-unit-ecommerce-768x515.webp 768w, /media/projects/2026/10/granvia-unit-ecommerce-1536x1030.webp 1536w, /media/projects/2026/10/granvia-unit-ecommerce-2048x1374.webp 2048w, /media/projects/2026/10/granvia-unit-ecommerce-1200x805.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="1933"
                height="2400"
                src="/media/projects/2026/10/granvia-unit-wellness.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-unit-wellness.webp 1933w, /media/projects/2026/10/granvia-unit-wellness-242x300.webp 242w, /media/projects/2026/10/granvia-unit-wellness-825x1024.webp 825w, /media/projects/2026/10/granvia-unit-wellness-768x954.webp 768w, /media/projects/2026/10/granvia-unit-wellness-1237x1536.webp 1237w, /media/projects/2026/10/granvia-unit-wellness-1649x2048.webp 1649w, /media/projects/2026/10/granvia-unit-wellness-1200x1490.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="2400"
                height="1610"
                src="/media/projects/2026/10/granvia-unit-studio.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-unit-studio.webp 2400w, /media/projects/2026/10/granvia-unit-studio-300x201.webp 300w, /media/projects/2026/10/granvia-unit-studio-1024x687.webp 1024w, /media/projects/2026/10/granvia-unit-studio-768x515.webp 768w, /media/projects/2026/10/granvia-unit-studio-1536x1030.webp 1536w, /media/projects/2026/10/granvia-unit-studio-2048x1374.webp 2048w, /media/projects/2026/10/granvia-unit-studio-1200x805.webp 1200w"
              />
            </li>
            <li className="reel__item">
              <img
                width="2400"
                height="1610"
                src="/media/projects/2026/10/granvia-unit-workshop.webp"
                className="attachment-full size-full"
                alt="Architectural concept render"
                loading="eager"
                fetchPriority="low"
                decoding="async"
                sizes="(max-width: 767px) 180vw, 24vw"
                srcSet="/media/projects/2026/10/granvia-unit-workshop.webp 2400w, /media/projects/2026/10/granvia-unit-workshop-300x201.webp 300w, /media/projects/2026/10/granvia-unit-workshop-1024x687.webp 1024w, /media/projects/2026/10/granvia-unit-workshop-768x515.webp 768w, /media/projects/2026/10/granvia-unit-workshop-1536x1030.webp 1536w, /media/projects/2026/10/granvia-unit-workshop-2048x1374.webp 2048w, /media/projects/2026/10/granvia-unit-workshop-1200x805.webp 1200w"
              />
            </li>
          </ul>
          <hr
            className="about-rule reel__progress"
            data-ref="progress"
            aria-hidden="true"
          />
        </div>
      </section>
      <section className="nextup on-dark" aria-labelledby="nextup-title">
        <h2
          className="nextup__label t-base"
          id="nextup-title"
          data-module="reveal"
          data-reveal="lines"
        >
          Next Hotel
        </h2>
        <div className="nextup__list" data-module="bend" data-fit="1">
          <article
            className="project-card"
            data-project=""
            data-coming-soon=""
            data-blur=""
            data-module="tip"
            data-tip-on=".project-card__media"
          >
            <div className="project-card__meta">
              <div className="project-card__title">
                <h3
                  className="project-card__name t-3xl t-headline"
                  data-module="reveal"
                >
                  Neel Mahal
                </h3>
                <p
                  className="project-card__address t-base"
                  data-module="reveal"
                >
                  Udaipur, Rajasthan
                </p>{" "}
              </div>
              <p className="status" data-status="launching-soon">
                <svg
                  className="status__icon"
                  data-module="reveal"
                  data-reveal="self"
                  data-y="8"
                  viewBox="0 0 14 14"
                  aria-hidden="true"
                >
                  <circle
                    className="status__track"
                    cx="7"
                    cy="7"
                    r="6"
                    pathLength="100"
                  />
                  <circle
                    className="status__arc"
                    cx="7"
                    cy="7"
                    r="6"
                    pathLength="100"
                  />
                </svg>
                <span data-module="reveal">Launching Soon</span>
              </p>
            </div>
            <div
              className="project-card__media"
              data-module="reveal"
              data-reveal="items"
            >
              <img
                width="2400"
                height="1290"
                src="/media/projects/2026/11/la-vida-group-escala-brisbane.webp"
                className="project-card__img"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="auto"
                data-reveal-item=""
                srcSet="/media/projects/2026/11/la-vida-group-escala-brisbane.webp 2400w, /media/projects/2026/11/la-vida-group-escala-brisbane-300x161.webp 300w, /media/projects/2026/11/la-vida-group-escala-brisbane-1024x550.webp 1024w, /media/projects/2026/11/la-vida-group-escala-brisbane-768x413.webp 768w, /media/projects/2026/11/la-vida-group-escala-brisbane-1536x826.webp 1536w, /media/projects/2026/11/la-vida-group-escala-brisbane-2048x1101.webp 2048w, /media/projects/2026/11/la-vida-group-escala-brisbane-1200x645.webp 1200w"
                sizes="auto, (max-width: 2400px) 100vw, 2400px"
              />
            </div>
            <template
              data-tip=""
              dangerouslySetInnerHTML={{
                __html: '<span class="tip__title">Hotel Coming Soon</span>',
              }}
            />
          </article>
        </div>
      </section>
      <section className="portfolio on-dark" aria-labelledby="portfolio-title">
        <h2
          className="portfolio__title"
          id="portfolio-title"
          data-module="reveal"
        >
          Explore more
          <br />
          SHUBH Hotel stays.
        </h2>
        <a className="portfolio__all footer__link t-base" href="/projects/">
          <span
            className="portfolio__back"
            data-module="reveal"
            data-reveal="self"
            data-y="10"
            data-trigger=".portfolio__all"
            data-delay="0.2"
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
          <span
            data-module="reveal"
            data-trigger=".portfolio__all"
            data-delay="0.25"
          >
            View all hotels
          </span>
        </a>
      </section>
    </div>
  );
}

function RegisterInterest() {
  return (
    <dialog
      className="rdialog"
      id="register-interest"
      data-module="dialog enquiry-form"
      aria-labelledby="ri-title"
      data-msg-required="This field is required."
      data-msg-email="Please enter a valid email address."
      data-msg-invalid="Please check the highlighted fields."
      data-msg-sending="Sending…"
      data-msg-success="Thanks for trying the registration form. This preview does not store your details."
      data-msg-error="Something went wrong on our side. Please try again in a moment."
      data-lenis-prevent=""
    >
      <button
        className="rdialog__close"
        type="button"
        data-close=""
        aria-label="Close"
      >
        <span aria-hidden="true" />
      </button>
      <h2 className="rdialog__title t-base" id="ri-title">
        Kesar Haveli
      </h2>
      <p className="rdialog__place">Jaipur, Rajasthan</p>
      <form
        data-hs-do-not-collect="true"
        className="rdialog__form"
        data-ref="form"
        action="#"
        method="post"
        noValidate
      >
        <input
          type="hidden"
          name="enquiry_type"
          value="register"
          data-ref="type"
        />
        <input type="hidden" name="project" value="kesar-haveli" />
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
        <div className="field field--half">
          <label className="visually-hidden" htmlFor="ri-first">
            First name (required)
          </label>
          <input
            className="field__input"
            id="ri-first"
            name="first_name"
            type="text"
            placeholder="First name *"
            autoComplete="given-name"
            required
            aria-describedby="ri-first-error"
          />
          <p
            className="field__error"
            id="ri-first-error"
            data-error-for="first_name"
          />
        </div>
        <div className="field field--half">
          <label className="visually-hidden" htmlFor="ri-last">
            Last name (required)
          </label>
          <input
            className="field__input"
            id="ri-last"
            name="last_name"
            type="text"
            placeholder="Last name *"
            autoComplete="family-name"
            required
            aria-describedby="ri-last-error"
          />
          <p
            className="field__error"
            id="ri-last-error"
            data-error-for="last_name"
          />
        </div>
        <div className="field field--half">
          <label className="visually-hidden" htmlFor="ri-phone">
            Phone (required)
          </label>
          <input
            className="field__input"
            id="ri-phone"
            name="phone"
            type="tel"
            placeholder="Phone *"
            autoComplete="tel"
            required
            aria-describedby="ri-phone-error"
          />
          <p
            className="field__error"
            id="ri-phone-error"
            data-error-for="phone"
          />
        </div>
        <div className="field field--half">
          <label className="visually-hidden" htmlFor="ri-email">
            Email address (required)
          </label>
          <input
            className="field__input"
            id="ri-email"
            name="email"
            type="email"
            placeholder="Email address *"
            autoComplete="email"
            required
            aria-describedby="ri-email-error"
          />
          <p
            className="field__error"
            id="ri-email-error"
            data-error-for="email"
          />
        </div>{" "}
        <div className="field">
          <label className="visually-hidden" htmlFor="ri-as">
            I'm enquiring as
          </label>
          <select
            className="field__input"
            id="ri-as"
            data-module="select"
            name="enquiring_as"
            aria-describedby="ri-as-error"
          >
            <option value="">I'm enquiring as</option>
            <option value="owner-occupier">A leisure traveller</option>
            <option value="investor">A business traveller</option>
            <option value="tenant">An event organiser</option>
            <option value="agent">A travel adviser</option>
            <option value="other">Other</option>
          </select>
          <p
            className="field__error"
            id="ri-as-error"
            data-error-for="enquiring_as"
          />
        </div>
        <div className="enquiry__foot">
          <p
            className="enquiry__status"
            data-ref="status"
            role="status"
            aria-live="polite"
          />
          <button
            className="newsletter__button newsletter__button--grey"
            type="submit"
            data-label="Register"
          >
            Register
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default function KesarHaveli() {
  return (
    <main id="main">
      <ProjectHero />
      <Overview />
      <Collage />
      <ProjectDetails />
      <RegisterInterest />
    </main>
  );
}
