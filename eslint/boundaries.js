const featureBoundaryPatterns = [
  {
    regex:
      "(?:^|[./])LiquidGlass/(?!(?:Glass|Button|StaticGlass|Tabs|DraggableTabs)(?:\\.tsx?)?$)",
    message:
      "Deep Module Violation: Private child components of LiquidGlass cannot be imported from outside. Import only from LiquidGlass/Glass, LiquidGlass/Button, LiquidGlass/StaticGlass, LiquidGlass/Tabs, or LiquidGlass/DraggableTabs. See .agents/rules/liquid-glass.md.",
  },
];

const generalRestrictedPatterns = [
  {
    regex: "^framer-motion$",
    message:
      "Build Invariant Violation: Import animations exclusively from 'motion/react' or 'motion'.",
  },
];

export const boundaryConfigs = [
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [...featureBoundaryPatterns, ...generalRestrictedPatterns],
        },
      ],
    },
  },
  {
    files: ["src/utils/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...featureBoundaryPatterns,
            ...generalRestrictedPatterns,
            {
              regex: "(?:^|[./])(?:hooks|store|components)/",
              message:
                "Tier 2 (utils) cannot import from Tier 3 (store, hooks) or Tier 4/5 (components).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/store/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...featureBoundaryPatterns,
            ...generalRestrictedPatterns,
            {
              regex: "(?:^|[./])components/",
              message:
                "Tier 3 (store, hooks) cannot import from Tier 4/5 (components).",
            },
          ],
        },
      ],
    },
  },
];
