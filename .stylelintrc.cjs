module.exports = {
  extends: [
    "stylelint-config-standard",
    "stylelint-config-recommended-scss"
  ],
  plugins: [
    "stylelint-scss"
  ],
  rules: {
    // Comprobaciones principales
    "selector-class-pattern": [
      "^[a-z0-9]+(?:-[a-z0-9]+)*(?:__(?:[a-z0-9]+(?:-[a-z0-9]+)*))?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$",
      {
        resolveNestedSelectors: true,
        message:
          "Usa BEM en kebab-case: bloque__elemento--modificador (ej: card-place__img--large)."
      }
    ],
    "selector-max-id": 0,
    "color-no-invalid-hex": true,
    "property-no-vendor-prefix": true,
    "value-no-vendor-prefix": true,
    "scss/at-rule-no-unknown": true,

    // Desactivamos reglas no necesarias para la PEC
    "import-notation": null,
    "scss/load-no-partial-leading-underscore": null,
    "scss/load-partial-extension": null,
    "color-function-alias-notation": null,
    "color-function-notation": null,
    "alpha-value-notation": null,
    "shorthand-property-no-redundant-values": null,
    "media-feature-range-notation": null,
    "at-rule-empty-line-before": null,
    "declaration-empty-line-before": null,
    "value-keyword-case": null,
  },
};
