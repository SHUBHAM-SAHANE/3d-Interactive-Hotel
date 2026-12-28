import React from "react";
function ProjectsIntro() {
  return (
    <section
      className="section projects-intro on-light"
      aria-labelledby="projects-title"
    >
      <div
        className="container projects-intro__head"
        data-module="rise"
        data-distance="-0.26"
      >
        <p
          className="projects-intro__eyebrow t-base"
          data-module="reveal"
          data-reveal="lines"
          data-when="load"
        >
          Our hotels
        </p>
        <h1
          className="t-4xl t-headline"
          id="projects-title"
          data-module="reveal"
          data-when="load"
          data-delay="0.15"
        >
          Find your next stay
        </h1>
      </div>
      <div
        className="projects-intro__rise"
        data-module="rise"
        data-distance="0.3"
      >
        <div
          className="bloom projects-intro__strip"
          data-module="bloom reveal"
          data-growth="/media/img/backgrounds/jasmine-strip-growth.png"
          data-reveal="self"
          data-when="load"
          data-delay="0.35"
          data-y="24"
        >
          <img
            className="bloom__base"
            src="/media/img/backgrounds/jasmine-climbing-wooden-post-2.webp"
            width="1440"
            height="196"
            alt=""
            decoding="async"
          />
          <img
            className="bloom__full"
            data-ref="full"
            src="/media/img/backgrounds/jasmine-climbing-wooden-post-1.webp"
            width="1440"
            height="196"
            alt=""
            decoding="async"
          />
        </div>
      </div>
      <a
        className="hero__scroll"
        href="#projects"
        data-module="scroll-to fade-away"
        data-after="40"
      >
        <span
          className="t-base"
          data-module="reveal"
          data-when="load"
          data-delay="0.5"
        >
          Scroll
        </span>
        <span
          className="hero__arrow-wrap"
          data-module="reveal"
          data-reveal="self"
          data-when="load"
          data-delay="0.62"
          data-y="14"
        >
          <span className="scroll-cue" aria-hidden="true">
            <span className="scroll-cue__bar" />
          </span>
        </span>
      </a>
    </section>
  );
}

function Showcase() {
  return (
    <section
      className="showcase on-dark"
      id="projects"
      data-module="ground showcase"
      data-ground="dark"
      data-start="top 62%"
      data-end="top 38%"
      aria-label="Hotels"
    >
      <div className="container showcase__inner">
        <nav
          className="showcase__pager"
          data-ref="pager"
          aria-label="Jump to hotel"
        >
          <button
            className="pager__item"
            type="button"
            data-go="0"
            aria-label="Go to Aruz palace"
          >
            <span className="pager__track" aria-hidden="true">
              <span className="pager__fill" />
            </span>
            <span className="pager__num">01</span>
          </button>
          <button
            className="pager__item"
            type="button"
            data-go="1"
            aria-label="Go to the next project, coming soon"
          >
            <span className="pager__track" aria-hidden="true">
              <span className="pager__fill" />
            </span>
            <span className="pager__num">02</span>
          </button>
          <button
            className="pager__item"
            type="button"
            data-go="2"
            aria-label="Go to the next project, coming soon"
          >
            <span className="pager__track" aria-hidden="true">
              <span className="pager__fill" />
            </span>
            <span className="pager__num">03</span>
          </button>
        </nav>
        <div className="showcase__list" data-module="bend">
          <article className="project-card" data-project="">
            <div className="project-card__meta">
              <div className="project-card__title">
                <h2
                  className="project-card__name t-3xl t-headline"
                  data-module="reveal"
                >
                  Aruz palace
                </h2>
                <p
                  className="project-card__address t-base"
                  data-module="reveal"
                >
                  Nashik, Maharashtra
                </p>{" "}
              </div>
              <p className="status" data-status="pre-construction">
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
                <span data-module="reveal">In development</span>
              </p>
            </div>
            <a
              className="project-card__media"
              href="/projects/aruz-palace/"
              aria-label="Explore hotel: Aruz palace"
              data-transition-title="Aruz palace"
              data-transition-meta="Nashik, Maharashtra"
              data-module="reveal"
              data-reveal="items"
            >
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/granvia-aerial-dusk-1.webp"
                className="project-card__img"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="auto"
                data-reveal-item=""
                srcSet="/media/projects/2026/10/granvia-aerial-dusk-1.webp 2000w, /media/projects/2026/10/granvia-aerial-dusk-1-300x167.webp 300w, /media/projects/2026/10/granvia-aerial-dusk-1-1024x571.webp 1024w, /media/projects/2026/10/granvia-aerial-dusk-1-768x429.webp 768w, /media/projects/2026/10/granvia-aerial-dusk-1-1536x857.webp 1536w, /media/projects/2026/10/granvia-aerial-dusk-1-1200x670.webp 1200w"
                sizes="auto, (max-width: 2000px) 100vw, 2000px"
              />
            </a>
            <a
              className="project-card__cta footer__link"
              href="/projects/aruz-palace/"
              data-transition-title="Aruz palace"
              data-transition-meta="Nashik, Maharashtra"
            >
              <span data-module="reveal">Explore Hotel</span>
              <svg
                className="tip__arrow project-card__arrow"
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
            <template
              data-tip="tip--action"
              dangerouslySetInnerHTML={{
                __html:
                  '<span class="tip__row"><span data-module="reveal">Explore Hotel</span><svg class="tip__arrow" viewBox="0 0 17 15" fill="none" aria-hidden="true"><path d="M0.5 7.5H16.5M9.5 14.5L16.5 7.5L9.5 0.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>',
              }}
            />
          </article>
          <article
            className="project-card"
            data-project=""
            data-coming-soon=""
            data-blur=""
          >
            <div className="project-card__meta">
              <div className="project-card__title">
                <h2
                  className="project-card__name t-3xl t-headline"
                  data-module="reveal"
                >
                  shubh palace
                </h2>
                <p
                  className="project-card__address t-base"
                  data-module="reveal"
                >
                  Akole, Maharashtra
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
          <article
            className="project-card"
            data-project=""
            data-coming-soon=""
            data-blur=""
          >
            <div className="project-card__meta">
              <div className="project-card__title">
                <h2
                  className="project-card__name t-3xl t-headline"
                  data-module="reveal"
                >
                  Coming Soon
                </h2>
              </div>
              <p className="status" data-status="coming-soon">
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
                <span data-module="reveal">Coming Soon</span>
              </p>
            </div>
            <div
              className="project-card__media"
              data-module="reveal"
              data-reveal="items"
            >
              <img
                width="2000"
                height="1116"
                src="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp"
                className="project-card__img"
                alt=""
                decoding="async"
                loading="lazy"
                data-warm=""
                fetchPriority="auto"
                data-reveal-item=""
                srcSet="/media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden.webp 2000w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-300x167.webp 300w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1024x571.webp 1024w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-768x429.webp 768w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1536x857.webp 1536w, /media/projects/2026/10/la-vida-group-concrete-tower-pavilion-pond-garden-1200x670.webp 1200w"
                sizes="auto, (max-width: 2000px) 100vw, 2000px"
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
      </div>
    </section>
  );
}

function Register() {
  return (
    <section
      className="section register on-light"
      data-module="ground"
      data-ground="light"
      data-start="top 62%"
      data-end="top 38%"
      aria-labelledby="register-title"
    >
      <div
        className="container register__copy"
        data-module="parallax"
        data-speed="0.16"
        data-trigger=".register"
        data-phone="1"
      >
        <h2
          className="newsletter__heading t-2xl"
          id="register-title"
          data-module="reveal"
        >
          More stays
          <br />
          are on the way.
        </h2>
        <div
          className="register__signup"
          data-module="register-form"
          data-msg-invalid="Please enter a valid email address."
          data-msg-success="Thanks for trying the sign-up form. This preview does not store your email."
          data-msg-error="Something went wrong on our side. Please try again in a moment."
        >
          <form
            data-hs-do-not-collect="true"
            className="newsletter__form"
            action="#"
            method="post"
            noValidate
          >
            <input type="hidden" name="enquiry_type" value="signup" />
            <input type="hidden" name="form" value="projects" />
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
            <label className="visually-hidden" htmlFor="register-email">
              Email
            </label>
            <input
              className="newsletter__input"
              id="register-email"
              type="email"
              name="email"
              placeholder="Email address"
              autoComplete="email"
              required
              aria-describedby="register-status"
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
            id="register-status"
            data-ref="status"
            role="status"
            aria-live="polite"
          />
        </div>
        <p className="register__body t-base">
          Sign up for hotel openings and updates from SHUBH Hotel.
        </p>
      </div>
      <img
        className="register__trellis"
        src="/media/img/backgrounds/wooden-fence.webp"
        width="1440"
        height="196"
        alt=""
        loading="lazy"
        decoding="async"
        data-module="parallax"
        data-rest="arrive"
        data-speed="0.9"
        data-trigger=".register"
        data-phone="0.8"
      />
    </section>
  );
}

export default function Projects() {
  return (
    <main id="main">
      <ProjectsIntro />
      <Showcase />
      <Register />
    </main>
  );
}
