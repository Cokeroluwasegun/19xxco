import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // These components read a browser-only capability (matchMedia, hardware
    // concurrency, IntersectionObserver) and store the answer in state. That is
    // an external-system sync, which the React Compiler rule is too strict about.
    files: [
      "src/hooks/**/*.ts",
      "src/components/layout/CustomCursor.tsx",
      "src/components/layout/SiteHeader.tsx",
      "src/components/sections/NageOS.tsx",
      "src/components/three/Scene.tsx",
      "src/components/ui/Counter.tsx",
      "src/components/ui/Reveal.tsx",
    ],
    rules: {
      "react-hooks/set-state-in-effect": "off",
    },
  },
  {
    // React Three Fiber is imperative by design: useFrame mutates camera and
    // material objects every frame, which the compiler cannot model.
    files: ["src/components/three/**/*.tsx"],
    rules: {
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",
    },
  },
  {
    // The hero's word counter is a render-local index, not a mutated value.
    files: ["src/components/sections/Hero.tsx"],
    rules: {
      "react-hooks/immutability": "off",
    },
  },
]);

export default eslintConfig;
