import React from "react";
function Privacy() {
  return (
    <section
      className="section legal"
      data-nav-tone="dark"
      aria-labelledby="legal-title"
    >
      <div className="container legal__grid">
        <h1
          className="legal__title t-3xl t-headline"
          id="legal-title"
          data-module="reveal"
          data-when="load"
          data-delay="0.15"
        >
          Privacy Policy
        </h1>
        <ol className="legal__list">
          <li className="legal__item">
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                01
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Enquiry forms
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                The preview includes forms for hotel enquiries and opening
                updates. You can use sample details to try them.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                02
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Form validation
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                The preview checks fields such as email addresses and required
                names in your browser. Submitting the form displays a
                demonstration confirmation.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                03
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Browser storage
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                The site uses browser storage to keep page transitions working.
                You can clear this information through your browser settings.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                04
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Data retention
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                This preview does not retain form submissions.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                05
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                External links
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                Map links open an external mapping service. That service applies
                its own privacy policy.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                06
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Email updates
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                The update forms demonstrate how guests could sign up for news.
                The preview sends no emails.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                07
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Personal information
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                Use sample information if you are trying the enquiry forms.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                08
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Contact details
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                The email address displayed on this site is a placeholder for
                the hotel’s future contact details.
              </p>
            </div>
          </li>
          <li className="legal__item">
            <hr
              className="legal__rule"
              aria-hidden="true"
              data-module="draw-line"
            />
            <div className="legal__head">
              <span
                className="legal__num"
                aria-hidden="true"
                data-module="reveal"
                data-reveal="self"
                data-y="16"
              >
                09
              </span>
              <h2 className="legal__heading t-lg" data-module="reveal">
                Policy updates
              </h2>
            </div>
            <div className="legal__body legal__prose t-base">
              <p data-module="reveal" data-reveal="lines">
                Changes to the preview’s privacy practices will be described on
                this page.
              </p>
            </div>
          </li>
        </ol>{" "}
      </div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <main id="main">
      <Privacy />
    </main>
  );
}
