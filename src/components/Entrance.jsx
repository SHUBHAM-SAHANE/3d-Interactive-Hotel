import React from "react";
export default function Entrance({ home, label }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <canvas
        className="page-shadow"
        data-module="tree-shadow"
        aria-hidden="true"
      />
      <div
        className="loader"
        data-loader=""
        data-entrance={home ? "outline" : undefined}
        data-prefetch-frames="/media/video/hero/v4/{s}/f_{i}.webp"
        data-prefetch-frame-sets="1280,1600,1920"
        data-prefetch-frame-count="287"
        role="progressbar"
        aria-label="Loading SHUBH Hotel"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      >
        <div
          className="loader__ground"
          data-loader-ground=""
          aria-hidden="true"
        />
        <div className="plate" data-loader-plate="">
          <span
            className="plate__line plate__line--h"
            data-plate-line="h1"
            aria-hidden="true"
          />
          <span
            className="plate__line plate__line--h"
            data-plate-line="h2"
            aria-hidden="true"
          />
          <span
            className="plate__line plate__line--h"
            data-plate-line="h3"
            aria-hidden="true"
          />
          <span
            className="plate__line plate__line--h"
            data-plate-line="h4"
            aria-hidden="true"
          />
          <span
            className="plate__line plate__line--v"
            data-plate-line="v1"
            aria-hidden="true"
          />
          <span
            className="plate__line plate__line--v"
            data-plate-line="v2"
            aria-hidden="true"
          />
          <div
            className="plate__mark"
            data-plate-mark=""
            role="img"
            aria-label="SHUBH Hotel"
          >
            <span className="plate__word" style={{ width: "100%" }}>
              <span data-plate-word="">
                <img
                  src="/media/img/logo/shubh-wordmark.svg"
                  width="1000"
                  height="178"
                  alt=""
                />
              </span>
            </span>
          </div>
          <div className="plate__track" data-plate-track="" aria-hidden="true">
            <span className="plate__fill" data-plate-fill="" />
          </div>
          <span className="plate__num-mask" aria-hidden="true">
            <span className="plate__num" data-plate-num="">
              0
            </span>
          </span>
          <p className="plate__slogan t-base" data-plate-slogan="">
            Stay close
            <br className="plate__break" /> to the place
          </p>
        </div>
      </div>
      <div className="sheet" data-sheet="" aria-hidden="true">
        <div className="sheet__face">
          <span className="sheet__line">
            <span className="sheet__name" data-sheet-name-text="">
              {label}
            </span>
          </span>
        </div>
      </div>
      <div
        className="route-progress"
        data-route-progress=""
        aria-hidden="true"
      />
    </>
  );
}
