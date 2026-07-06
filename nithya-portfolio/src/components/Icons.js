import React from "react";

function base(props) {
  return {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...props,
  };
}

export function IconArrowRight(props) {
  return (
    <svg {...base(props)}>
      <path
        d="M5 12h12m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base(props)}>
      <path
        d="M4 6h16v12H4V6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconLinkedIn(props) {
  return (
    <svg {...base(props)}>
      <path
        d="M6.5 10.5V18M6.5 7.5v.01M10 10.5V18m0-4c0-2 1-3.5 3-3.5s3 1.5 3 3.5v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.5 4.5h15v15h-15v-15Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconGitHub(props) {
  return (
    <svg {...base(props)}>
      <path
        d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .3-1.7 1-2.3-3.4-.4-7-1.7-7-7.5 0-1.9.7-3.4 1.8-4.6-.2-.4-.8-2 .2-4.1 0 0 1.5-.5 5 1.9 1.5-.4 3-.6 4.5-.6s3 .2 4.5.6c3.5-2.4 5-1.9 5-1.9 1 2.1.4 3.7.2 4.1 1.1 1.2 1.8 2.7 1.8 4.6 0 5.8-3.6 7.1-7 7.5 1 .6 1 1.4 1 2.3V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg {...base(props)}>
      <path
        d="M12 22s7-4.5 7-12a7 7 0 1 0-14 0c0 7.5 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
