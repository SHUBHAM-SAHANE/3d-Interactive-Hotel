import React from "react";
function AboutHero() {
  return (
    <section
      className="about-hero"
      data-nav-tone="dark"
      aria-labelledby="about-title"
    >
      <div className="about-hero__frame" aria-hidden="true">
        <img
          className="about-hero__layer about-hero__layer--bottom"
          src="/media/img/backgrounds/about-balcony-bottom-1440.webp"
          srcSet="/media/img/backgrounds/about-balcony-bottom-960.webp 960w, /media/img/backgrounds/about-balcony-bottom-1440.webp 1440w"
          sizes="(max-aspect-ratio: 5/3) 167vh, 100vw"
          width="1440"
          height="1036"
          alt=""
          decoding="async"
          fetchPriority="high"
          data-module="rise"
          data-distance="-0.3"
          data-phone="0.7"
        />
        <img
          className="about-hero__layer about-hero__layer--top"
          src="/media/img/backgrounds/about-balcony-top-1440.webp"
          srcSet="/media/img/backgrounds/about-balcony-top-960.webp 960w, /media/img/backgrounds/about-balcony-top-1440.webp 1440w"
          sizes="(max-aspect-ratio: 5/3) 167vh, 100vw"
          width="1440"
          height="1036"
          alt=""
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="about-hero__head">
        <p
          className="label-caps"
          data-module="reveal"
          data-reveal="lines"
          data-when="load"
        >
          About
        </p>
        <h1
          className="about-hero__title t-xl"
          id="about-title"
          data-module="reveal"
          data-when="load"
          data-delay="0.1"
        >
          Boutique Indian hotels,
          <br />
          rooted in place.
        </h1>
      </div>
      <p
        className="about-hero__body t-base"
        data-module="reveal"
        data-reveal="lines"
        data-when="load"
        data-delay="0.35"
      >
        SHUBH Hotel is a boutique Indian hotel concept. Our first two stays
        are planned for Jaipur and Udaipur.
      </p>
    </section>
  );
}

function Introduction() {
  return (
    <section
      className="about-intro"
      data-module="handoff"
      data-blur=".about-hero"
      data-cover="true"
      aria-labelledby="intro-title"
    >
      <img
        className="about-intro__branch"
        src="/media/img/backgrounds/tree-branch-900.webp"
        srcSet="/media/img/backgrounds/tree-branch-600.webp 600w, /media/img/backgrounds/tree-branch-900.webp 900w, /media/img/backgrounds/tree-branch-1300.webp 1300w, /media/img/backgrounds/tree-branch-1800.webp 1800w"
        sizes="(max-width: 767px) 80vw, 54vw"
        width="775"
        height="472"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="container about-intro__grid">
        <div className="about-intro__lede">
          <p className="t-base" data-module="reveal" data-reveal="lines">
            We plan each hotel around the place itself, from the shape of the
            courtyard to what arrives at the breakfast table.
          </p>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.15"
          >
            Architecture, food and service come together to welcome guests.
          </p>
        </div>
        <h2
          className="about-intro__title t-3xl"
          id="intro-title"
          data-module="reveal"
        >
          We design,
          <br />
          host and care.
        </h2>
        <div className="about-intro__mission">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our mission
          </p>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.2"
          >
            We create places to stay that reflect their neighbourhoods, with
            regional food, Indian craftsmanship and warm, attentive service.
          </p>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="philosophy" aria-labelledby="philosophy-title">
      <div
        className="philosophy__pergola"
        aria-hidden="true"
        data-module="parallax"
        data-speed="-0.12"
      >
        <img
          src="/media/img/backgrounds/pergola-2000.webp"
          srcSet="/media/img/backgrounds/pergola-800.webp 800w, /media/img/backgrounds/pergola-1200.webp 1200w, /media/img/backgrounds/pergola-1600.webp 1600w, /media/img/backgrounds/pergola-2000.webp 2000w, /media/img/backgrounds/pergola-2800.webp 2800w, /media/img/backgrounds/pergola-3600.webp 3600w"
          sizes="(max-width: 767px) 190vw, 110vw"
          loading="lazy"
          width="2000"
          height="490"
          alt=""
          decoding="async"
        />
      </div>
      <div className="container philosophy__grid">
        <div className="philosophy__head">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our philosophy
          </p>
          <h2
            className="philosophy__title t-2xl"
            id="philosophy-title"
            data-module="reveal"
            data-delay="0.1"
          >
            Hospitality
            <br />
            starts with place.
          </h2>
        </div>
        <div className="philosophy__body">
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.2"
          >
            A courtyard, a good meal and a conversation can make a city feel
            familiar.
          </p>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.3"
          >
            We think about how guests move through the hotel, from the first cup
            of chai to the quiet of their room at the end of the day.
          </p>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.4"
          >
            We take our cues from shaded verandahs, textured walls and planted
            courtyards. These familiar forms work well in Rajasthan’s climate
            and give guests room to slow down.
          </p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <div className="about-dark">
      <section
        className="story"
        data-module="ground"
        data-ground="dark"
        data-trigger=".philosophy__grid"
        data-start="top 8%"
        data-end="top -42%"
        aria-labelledby="story-title"
      >
        <div className="container story__intro">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our story
          </p>
          <h2
            className="story__heading t-2xl"
            id="story-title"
            data-module="reveal"
            data-delay="0.1"
          >
            How we got here
          </h2>
        </div>
        <hr
          className="about-rule story__rule"
          aria-hidden="true"
          data-module="draw-line"
        />
        <div data-module="story-timeline">
          <div className="story__steps" data-ref="steps" />
        </div>
        <hr className="about-rule story__end" aria-hidden="true" />
      </section>
      <section className="directors on-dark" aria-labelledby="team-title">
        <div className="container directors__head">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Our team
          </p>
          <h2
            className="directors__title t-2xl"
            id="team-title"
            data-module="reveal"
            data-delay="0.1"
          >
            Two parts of
            <br />
            the guest experience.
          </h2>
        </div>
        <hr
          className="about-rule"
          aria-hidden="true"
          data-module="draw-line"
          data-trigger=".directors__head"
          data-start="bottom Local"
          data-end="center 55%"
        />
        <div className="container directors__grid">
          <article className="director" aria-labelledby="director-orise">
            <div>
              <h3
                className="director__name t-base"
                id="director-orise"
                data-module="reveal"
              >
                Hotel design
              </h3>
              <p
                className="director__role"
                data-module="reveal"
                data-reveal="lines"
                data-delay="0.1"
              >
                Spaces & materials
              </p>
            </div>
            <p
              className="t-base"
              data-module="reveal"
              data-reveal="lines"
              data-delay="0.2"
            >
              Courtyards, natural light and local materials.
            </p>
            <p
              className="t-base"
              data-module="reveal"
              data-reveal="lines"
              data-delay="0.3"
            >
              The design begins with how guests use the hotel. Shaded spaces
              help keep afternoons comfortable, while local finishes give each
              room a sense of place.
            </p>
          </article>
          <article className="director" aria-labelledby="director-kieran">
            <div>
              <h3
                className="director__name t-base"
                id="director-kieran"
                data-module="reveal"
              >
                Guest services
              </h3>
              <p
                className="director__role"
                data-module="reveal"
                data-reveal="lines"
                data-delay="0.1"
              >
                Food & hospitality
              </p>
            </div>
            <p
              className="t-base"
              data-module="reveal"
              data-reveal="lines"
              data-delay="0.2"
            >
              Warm welcomes, regional menus and help exploring the city.
            </p>
            <p
              className="t-base"
              data-module="reveal"
              data-reveal="lines"
              data-delay="0.3"
            >
              From a well-timed cup of chai to a recommendation for a
              neighbourhood market, the guest experience is built around
              practical care.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

function LatestProject() {
  return (
    <section
      className="latest on-light"
      data-module="ground"
      data-ground="light"
      data-start="top 50%"
      data-end="top top"
      aria-labelledby="latest-title"
    >
      <div className="latest__stage">
        <img
          className="latest__panel latest__panel--left"
          src="/media/img/project/greenery-panel-left.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="latest__panel latest__panel--right"
          src="/media/img/project/greenery-panel-right.webp"
          width="212"
          height="769"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="latest__head">
          <p className="label-caps" data-module="reveal" data-reveal="lines">
            Featured hotel
          </p>
          <h2
            className="latest__title t-4xl"
            id="latest-title"
            data-module="reveal"
            data-reveal="chars"
            data-stagger="0.04"
            data-delay="0.1"
          >
            Kesar Haveli
          </h2>
          <p
            className="t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.3"
          >
            Jaipur, Rajasthan
          </p>
        </div>
        <a
          className="latest__media"
          href="/projects/kesar-haveli/"
          data-nav-tone="dark"
          data-nav-live=""
          aria-label="Explore hotel: Kesar Haveli"
          data-transition-title="Kesar Haveli"
          data-transition-meta="Jaipur, Rajasthan"
          data-module="grow tip"
          data-grow="fill"
          data-after="0"
          data-until="1"
          data-push-up=".latest__head"
          data-push-left=".latest__panel--left"
          data-push-right=".latest__panel--right"
        >
          <template
            data-tip="tip--action"
            dangerouslySetInnerHTML={{
              __html:
                '<span class="tip__row"><span>Explore Hotel</span><svg class="tip__arrow" viewBox="0 0 17 15" fill="none" aria-hidden="true"><path d="M0.5 7.5H16.5M9.5 14.5L16.5 7.5L9.5 0.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>',
            }}
          />
          <img
            width="2000"
            height="1116"
            src="/media/projects/2026/10/granvia-aerial-dusk-1.webp"
            className=" wp-post-image"
            alt=""
            loading="lazy"
            decoding="async"
            sizes="100vw"
            srcSet="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
          />{" "}
        </a>
        <a
          className="latest__cta footer__link"
          href="/projects/kesar-haveli/"
          data-transition-title="Kesar Haveli"
          data-transition-meta="Jaipur, Rajasthan"
        >
          <span data-module="reveal">Explore Hotel</span>
          <svg
            className="tip__arrow latest__arrow"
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
    </section>
  );
}

export default function About() {
  return (
    <main id="main">
      <AboutHero />
      <Introduction />
      <Philosophy />
      <Story />
      <LatestProject />
    </main>
  );
}
