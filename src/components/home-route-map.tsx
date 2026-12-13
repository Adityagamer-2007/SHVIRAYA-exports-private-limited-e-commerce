"use client";

import { motion } from "motion/react";

export function HomeRouteMap() {
  return (
    <figure className="route-map">
      <svg
        aria-hidden="true"
        className="route-map__svg"
        viewBox="0 0 800 440"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            height="9"
            id="map-dots"
            patternUnits="userSpaceOnUse"
            width="9"
          >
            <circle cx="2.2" cy="2.2" fill="#4A2410" fillOpacity=".3" r="1.7" />
          </pattern>
          <marker
            id="route-arrow"
            markerHeight="7"
            markerWidth="8"
            orient="auto"
            refX="6.3"
            refY="3.5"
          >
            <path d="M0 0 7 3.5 0 7" fill="none" stroke="#C99A2E" strokeWidth="1.4" />
          </marker>
        </defs>

        <g fill="url(#map-dots)">
          <path d="m54 100 21-26 35-12 42 5 29 17 20 27-9 22-18 7 11 22-20 15-12 27-21 17-22-9-13-19-17-12-9-27-19-8-6-23Zm-20-18 21-14 16 7-11 17-19 6Zm128 108 17 8 11 19 18 12 13 22-7 12-15-9-12-23-18-15Z" />
          <path d="m229 215 26 6 21 21 16 34 8 38-9 28-10 27-13 34-13-14-6-35-14-27-4-30-13-25-3-30-13-18Z" />
          <path d="m247 64 29-20 27 9 10 20-12 19-29 1-20-12Z" />
          <path d="m351 112 20-27 31-10 21 8 18-2 17 16-6 15-21 3-5 15-18 5-10-10-19 6-14-8Z" />
          <path d="m403 160 25-16 30 3 19 20 5 31-10 30-7 33-15 32-19 24-13-19-3-26-14-25-7-28-12-20 3-27Z" />
          <path d="m455 102 30-24 34-2 20-15 38 8 22-5 35 17 26 5 20 20-7 17-28-1-17 15-25-5-17 15-20-5-15 17-25-6-19 13-20-7-10-19-22-6-9-19-22-6Z" />
          <path d="m537 176 19-16 19 6 10 17-11 20-8 27-12 24-11 25-14-16-2-26-9-18 7-19-7-19Z" />
          <path d="m648 277 22-18 35 5 25 15 15 24-16 19-33 3-27-13-18-18Z" />
          <path d="m722 177 13-12 12 4-2 15-14 8Z" />
        </g>

        <path
          className="route-map__route-static"
          d="M671 162 C641 177 614 198 579 222 C546 219 516 194 497 171 C480 151 462 144 438 145"
          fill="none"
          markerEnd="url(#route-arrow)"
          stroke="#C99A2E"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
        <motion.path
          animate={{ pathLength: 1 }}
          className="route-map__route-draw"
          d="M671 162 C641 177 614 198 579 222 C546 219 516 194 497 171 C480 151 462 144 438 145"
          fill="none"
          initial={{ pathLength: 0 }}
          markerEnd="url(#route-arrow)"
          stroke="#C99A2E"
          strokeLinecap="round"
          strokeWidth="2.5"
          transition={{ duration: 2.4, ease: [0.45, 0, 0.2, 1] }}
        />
        <circle
          className="route-map__pulse"
          cx="579"
          cy="222"
          fill="none"
          r="7"
          stroke="#C99A2E"
          strokeWidth="2"
        />
        <circle cx="671" cy="162" fill="#C99A2E" r="4" />
        <circle cx="579" cy="222" fill="#FFFFFF" r="5.2" stroke="#C99A2E" strokeWidth="2" />
        <text className="route-map__label" x="677" y="146">
          China
        </text>
        <text className="route-map__label route-map__label--city" x="588" y="241">
          New Delhi
        </text>
        <text className="route-map__label route-map__label--markets" x="403" y="129">
          Wider markets
        </text>
      </svg>
      <figcaption className="sr-only">
        A dotted world map showing a gold trade route from China through New
        Delhi to wider markets.
      </figcaption>
    </figure>
  );
}
