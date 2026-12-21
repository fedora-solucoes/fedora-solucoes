export default [
  {
    ignores: [
      "dist/**",
      ".local/**",
      ".astro/**",
      ".taste-skill/**",
      ".wrangler/**",
    ],
  },
  {
    files: ["**/*.mjs"],
    rules: {
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-constant-condition": "error",
      "no-undef": "error",
    },
    languageOptions: {
      globals: Object.fromEntries(
        "document console process URL Buffer window location matchMedia navigator requestAnimationFrame"
          .split(" ")
          .map((k) => [k, "readonly"]),
      ),
    },
  },
];
