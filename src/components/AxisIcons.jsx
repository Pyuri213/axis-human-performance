const iconProps = (className = "w-4 h-4") => ({
  className,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const IconArrowRight = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconArrowLeft = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M19 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const IconArrowUp = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </svg>
);

export const IconCheck = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconClose = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

export const IconPlus = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

export const IconMinus = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M5 12h14" />
  </svg>
);

export const IconRefresh = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

export const IconSun = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
  </svg>
);

export const IconMoon = ({ className = "w-4 h-4" }) => (
  <svg {...iconProps(className)}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
  </svg>
);

export const IconMenu = ({ className = "w-5 h-5" }) => (
  <svg {...iconProps(className)}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

export const IconLayers = ({ className = "w-5 h-5" }) => (
  <svg {...iconProps(className)}>
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 16 9 5 9-5" />
  </svg>
);

export const IconUsers = ({ className = "w-5 h-5" }) => (
  <svg {...iconProps(className)}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 19.5a6.5 6.5 0 0 1 13 0" />
    <path d="M16 7.5a3 3 0 1 1 0 5.5" />
    <path d="M21.5 19.5a5 5 0 0 0-4.2-4.9" />
  </svg>
);

export const IconActivity = ({ className = "w-5 h-5" }) => (
  <svg {...iconProps(className)}>
    <path d="M3 12h4l3-7 4 14 3-7h4" />
  </svg>
);

export const IconTrending = ({ className = "w-5 h-5" }) => (
  <svg {...iconProps(className)}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
);
