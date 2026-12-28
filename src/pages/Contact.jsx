import React from "react";
function Enquiry() {
  return (
    <section
      className="contact"
      data-module="occlude"
      data-by=".pergola img"
      data-select-floor=".pergola"
      aria-labelledby="contact-title"
    >
      <div
        className="contact__body"
        data-module="parallax"
        data-trigger=".contact"
        data-rest="top"
        data-speed="0.45"
        data-tablet="0.15"
      >
        <div
          className="contact__grid"
          data-module="enquiry-form"
          data-hold="(min-width: 768px)"
          data-msg-required="This field is required."
          data-msg-email="Please enter a valid email address."
          data-msg-invalid="Please check the highlighted fields."
          data-msg-sending="Sending…"
          data-msg-success="Thanks for trying the enquiry form. This preview does not send messages."
          data-msg-error="Something went wrong on our side. Please try again, or email us directly."
        >
          <p
            className="contact__ask"
            data-module="reveal"
            data-reveal="lines"
            data-when="load"
          >
            What can we help with?
          </p>
          <h1
            className="contact__title t-xl"
            id="contact-title"
            data-module="reveal"
            data-when="load"
            data-delay="0.1"
          >
            Let's talk
          </h1>
          <div
            className="enquiry__tabs"
            role="group"
            aria-label="What can we help with?"
            data-module="reveal"
            data-reveal="self"
            data-y="16"
            data-when="load"
            data-delay="0.2"
          >
            <span
              className="enquiry__fill"
              data-ref="fill"
              aria-hidden="true"
            />
            <button
              className="enquiry__tab"
              type="button"
              data-type="general"
              aria-pressed="true"
              aria-controls="enquiry"
            >
              General enquiry
            </button>
            <button
              className="enquiry__tab"
              type="button"
              data-type="project"
              aria-pressed="false"
              aria-controls="enquiry"
            >
              Hotel enquiry
            </button>
            <button
              className="enquiry__tab"
              type="button"
              data-type="partnership"
              aria-pressed="false"
              aria-controls="enquiry"
            >
              Partnership
            </button>
          </div>
          <hr className="contact__rule" aria-hidden="true" />
          <form
            data-hs-do-not-collect="true"
            className="enquiry__form"
            id="enquiry"
            data-ref="form"
            action="#"
            method="post"
            noValidate
            data-module="reveal"
            data-reveal="self"
            data-y="24"
            data-when="load"
            data-delay="0.3"
          >
            <input
              type="hidden"
              name="enquiry_type"
              value="general"
              data-ref="type"
            />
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
            <div
              className="field field--half"
              data-for="general project partnership"
            >
              <label className="visually-hidden" htmlFor="enq-first">
                First name (required)
              </label>
              <input
                className="field__input"
                id="enq-first"
                name="first_name"
                type="text"
                placeholder="First name *"
                autoComplete="given-name"
                required
                aria-describedby="enq-first-error"
              />
              <p
                className="field__error"
                id="enq-first-error"
                data-error-for="first_name"
              />
            </div>
            <div
              className="field field--half"
              data-for="general project partnership"
            >
              <label className="visually-hidden" htmlFor="enq-last">
                Last name (required)
              </label>
              <input
                className="field__input"
                id="enq-last"
                name="last_name"
                type="text"
                placeholder="Last name *"
                autoComplete="family-name"
                required
                aria-describedby="enq-last-error"
              />
              <p
                className="field__error"
                id="enq-last-error"
                data-error-for="last_name"
              />
            </div>
            <div
              className="field field--half"
              data-for="general project partnership"
            >
              <label className="visually-hidden" htmlFor="enq-phone">
                Phone
              </label>
              <input
                className="field__input"
                id="enq-phone"
                name="phone"
                type="tel"
                placeholder="Phone"
                autoComplete="tel"
                aria-describedby="enq-phone-error"
                data-required-for="general project"
                data-placeholder-required="Phone *"
              />
              <p
                className="field__error"
                id="enq-phone-error"
                data-error-for="phone"
              />
            </div>
            <div
              className="field field--half"
              data-for="general project partnership"
            >
              <label className="visually-hidden" htmlFor="enq-email">
                Email address (required)
              </label>
              <input
                className="field__input"
                id="enq-email"
                name="email"
                type="email"
                placeholder="Email Address *"
                autoComplete="email"
                required
                aria-describedby="enq-email-error"
              />
              <p
                className="field__error"
                id="enq-email-error"
                data-error-for="email"
              />
            </div>
            <div className="field field--half" data-for="partnership">
              <label className="visually-hidden" htmlFor="enq-company">
                Company
              </label>
              <input
                className="field__input"
                id="enq-company"
                name="company"
                type="text"
                placeholder="Company"
                autoComplete="organization"
                aria-describedby="enq-company-error"
              />
              <p
                className="field__error"
                id="enq-company-error"
                data-error-for="company"
              />
            </div>
            <div className="field field--half" data-for="project">
              <label className="visually-hidden" htmlFor="enq-project">
                Hotel of interest
              </label>
              <select
                className="field__input"
                id="enq-project"
                data-module="select"
                name="project"
                aria-describedby="enq-project-error"
              >
                <option value="">Hotel of interest</option>
                <option value="aruz-palace">Aruz palace</option>
                <option value="shubh-palace">shubh palace</option>
              </select>
              <p
                className="field__error"
                id="enq-project-error"
                data-error-for="project"
              />
            </div>
            <div className="field field--half" data-for="project">
              <label className="visually-hidden" htmlFor="enq-as">
                I'm enquiring as
              </label>
              <select
                className="field__input"
                id="enq-as"
                data-module="select"
                data-choices="enquiring_as"
                name="enquiring_as"
                aria-describedby="enq-as-error"
              >
                <option value="">I'm enquiring as</option>
                <option value="owner-occupier">A leisure traveller</option>
                <option value="investor">A business traveller</option>
                <option value="tenant">An event organiser</option>
                <option value="agent">A travel adviser</option>
                <option value="other">Other</option>{" "}
              </select>
              <p
                className="field__error"
                id="enq-as-error"
                data-error-for="enquiring_as"
              />
            </div>
            <div className="field field--half" data-for="partnership">
              <label className="visually-hidden" htmlFor="enq-area">
                Area of interest
              </label>
              <select
                className="field__input"
                id="enq-area"
                data-module="select"
                data-choices="area_of_interest"
                name="area_of_interest"
                aria-describedby="enq-area-error"
              >
                <option value="">Area of interest</option>
                <option value="land">Local experiences</option>
                <option value="capital">Hospitality partnership</option>
                <option value="consultant">
                  Design or craft collaboration
                </option>
                <option value="agency">Travel trade</option>
                <option value="media">Media or events</option>
                <option value="other">Other</option>{" "}
              </select>
              <p
                className="field__error"
                id="enq-area-error"
                data-error-for="area_of_interest"
              />
            </div>
            <div className="field" data-for="general project partnership">
              <label className="visually-hidden" htmlFor="enq-message">
                Message (required)
              </label>
              <textarea
                className="field__input"
                id="enq-message"
                name="message"
                rows="2"
                placeholder="Message *"
                required
                aria-describedby="enq-message-error"
              />
              <p
                className="field__error"
                id="enq-message-error"
                data-error-for="message"
              />
            </div>
            <div
              className="field field--check"
              data-for="general project partnership"
            >
              <label className="check">
                <input
                  className="check__input"
                  type="checkbox"
                  name="updates"
                  value="yes"
                />
                <span className="check__box" aria-hidden="true" />
                <span className="check__text">
                  Send me hotel opening updates by email. You can unsubscribe at
                  any time.
                </span>
              </label>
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
                data-label="Send"
              >
                Send
              </button>
            </div>
          </form>
          <div className="contact__details">
            <div className="contact__block">
              <p
                className="contact__label"
                data-module="reveal"
                data-reveal="lines"
                data-when="load"
                data-delay="0.3"
              >
                Contact
              </p>
              <a className="footer__link" href="mailto:shubhamsahane0718@gmail.com">
                <span data-module="reveal" data-when="load" data-delay="0.35">
                  stay@shubh.example
                </span>
              </a>{" "}
            </div>
            <div className="contact__block">
              <p
                className="contact__label"
                data-module="reveal"
                data-reveal="lines"
                data-when="load"
                data-delay="0.4"
              >
                Office
              </p>
              <p
                className="contact__address"
                data-module="reveal"
                data-reveal="self"
                data-y="12"
                data-when="load"
                data-delay="0.45"
              >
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
        </div>
      </div>
      <div
        className="contact__media"
        data-module="parallax"
        data-trigger=".contact"
        data-rest="top"
        data-speed="0.45"
        data-tablet="0.15"
      >
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet="/media/img/story/la-vida-group-off-form-concrete-balconies-trees-tall-800.webp 800w, /media/img/story/la-vida-group-off-form-concrete-balconies-trees-tall-1216.webp 1216w"
            sizes="40vw"
            width="1216"
            height="1536"
          />
          <img
            src="/media/img/story/la-vida-group-off-form-concrete-balconies-trees-2000.webp"
            srcSet="/media/img/story/la-vida-group-off-form-concrete-balconies-trees-800.webp 800w, /media/img/story/la-vida-group-off-form-concrete-balconies-trees-1200.webp 1200w, /media/img/story/la-vida-group-off-form-concrete-balconies-trees-1600.webp 1600w, /media/img/story/la-vida-group-off-form-concrete-balconies-trees-2000.webp 2000w"
            sizes="(max-width: 767px) 100vw, 125vw"
            width="2000"
            height="1116"
            alt="Off-form concrete balconies and timber cladding seen past a gum tree trunk"
            style={{ objectPosition: "60% 50%" }}
            decoding="async"
            fetchPriority="high"
            data-module="parallax"
            data-speed="-0.11"
            data-scale="1.25"
          />
        </picture>
      </div>
    </section>
  );
}

function Pergola() {
  return (
    <div
      className="pergola"
      aria-hidden="true"
      data-module="rise"
      data-distance="0.3"
      data-tablet="0.5"
      data-trigger=".contact"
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
  );
}

function Notify() {
  return (
    <section className="section notify" aria-labelledby="notify-title">
      <div className="container notify__grid">
        <div className="notify__copy">
          <h2
            className="newsletter__heading t-2xl notify__heading"
            id="notify-title"
            data-module="reveal"
          >
            Be notified first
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
              <input type="hidden" name="form" value="contact" />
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
              <label className="visually-hidden" htmlFor="notify-email">
                Email
              </label>
              <input
                className="newsletter__input"
                id="notify-email"
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                required
                aria-describedby="notify-status"
              />
              <button
                className="newsletter__button newsletter__button--grey"
                type="submit"
                data-label="Register"
              >
                Register
              </button>
            </form>
            <p
              className="register__status"
              id="notify-status"
              data-ref="status"
              role="status"
              aria-live="polite"
            />
          </div>
          <p
            className="notify__body t-base"
            data-module="reveal"
            data-reveal="lines"
            data-delay="0.25"
          >
            Sign up for hotel openings and updates from SHUBH Hotel.
          </p>
        </div>
        <div className="notify__aside"></div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <main id="main">
      <Enquiry />
      <Pergola />
      <Notify />
    </main>
  );
}
