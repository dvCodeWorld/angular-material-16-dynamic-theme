/**
 * Complete Angular Material Component CSS Variables Template
 * Converted from SCSS nested syntax to flat CSS format for dynamic injection
 */
export const MATERIAL_VARIABLES_CSS_TEMPLATE = `
/* ========================================
   ANGULAR MATERIAL 16 COMPONENT CSS VARIABLES
   ========================================
   Author: Divyanshu Shrivastava
   Date: 2025-09-15
   Version: 1.0.0
   License: MIT
   ======================================== */

   /*
    * These variables are used to store the primary, accent, and warn colors globally via user input
    *
    * --mat-primary-color: Any Color;
    * --mat-accent-color: Any Color;
    * --mat-warn-color: Any Color;
    */

    /* Base Variables - Common for all themes */
    body {
         /* State opacities */
         --mat-hover-opacity: 0.08;
         --mat-focus-opacity: 0.24;
         --mat-pressed-opacity: 0.24;
         --mat-dragged-opacity: 0.16;
     
         /* Border radius */
         --mat-border-radius-4: 4px;
         --mat-border-radius-8: 8px;
         --mat-border-radius-12: 12px;
         --mat-border-radius-16: 16px;
         
         /* Transparent color */
         --mat-transparent-color: transparent;
    }

    /* Light Theme Variables */
    body.theme-light {
         /* Neutral colors for light theme */
         --mat-background-color: #ffffff;
         --mat-background-color-rgb: 255, 255, 255;
         --mat-surface-color: #f5f5f5;
         --mat-text-color: #212121;
         --mat-text-color-rgb: 33, 33, 33;
         --mat-secondary-text-color: rgba(33, 33, 33, 0.7);
         --mat-disabled-color: rgba(33, 33, 33, 0.38);
         --mat-disabled-background-color: #e0e0e0;
         --mat-divider-color: rgba(33, 33, 33, 0.12);
         
         /* Card and surface colors */
         --mat-card-background-color: #ffffff;
         --mat-chip-background-color: #e0e0e0;
         --mat-shadow-color: rgba(0, 0, 0, 0.2);
         --mat-disabled-opacity: 0.38;
         
         /* Elevation shadows for light theme */
         --mat-elevation-0: none;
         --mat-elevation-1: 0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(0, 0, 0, 0.14),
             0px 1px 3px 0px rgba(0, 0, 0, 0.12);
         --mat-elevation-2: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14),
             0px 1px 5px 0px rgba(0, 0, 0, 0.12);
         --mat-elevation-3: 0px 3px 3px -2px rgba(0, 0, 0, 0.2), 0px 3px 4px 0px rgba(0, 0, 0, 0.14),
             0px 1px 8px 0px rgba(0, 0, 0, 0.12);
    }

    /* Dark Theme Variables */
    body.theme-dark {
         /* Neutral colors for dark theme */
         --mat-background-color: #303030;
         --mat-background-color-rgb: 48, 48, 48;
         --mat-surface-color: #424242;
         --mat-text-color: #ffffff;
         --mat-text-color-rgb: 255, 255, 255;
         --mat-secondary-text-color: rgba(255, 255, 255, 0.7);
         --mat-disabled-color: rgba(255, 255, 255, 0.5);
         --mat-disabled-background-color: #616161;
         --mat-divider-color: rgba(255, 255, 255, 0.12);
         
         /* Card and surface colors */
         --mat-card-background-color: #424242;
         --mat-chip-background-color: #616161;
         --mat-shadow-color: rgba(0, 0, 0, 0.5);
         --mat-disabled-opacity: 0.5;
         
         /* Elevation shadows for dark theme */
         --mat-elevation-0: none;
         --mat-elevation-1: 0px 2px 1px -1px rgba(0, 0, 0, 0.3), 0px 1px 1px 0px rgba(0, 0, 0, 0.24),
             0px 1px 3px 0px rgba(0, 0, 0, 0.20);
         --mat-elevation-2: 0px 3px 1px -2px rgba(0, 0, 0, 0.3), 0px 2px 2px 0px rgba(0, 0, 0, 0.24),
             0px 1px 5px 0px rgba(0, 0, 0, 0.20);
         --mat-elevation-3: 0px 3px 3px -2px rgba(0, 0, 0, 0.3), 0px 3px 4px 0px rgba(0, 0, 0, 0.24),
             0px 1px 8px 0px rgba(0, 0, 0, 0.20);
    }

    /* Color Scheme Theme Variables (Custom colors) - Adapts to system preference */
    body.theme-color-scheme {
         /* Default to light theme colors */
         --mat-background-color: #ffffff;
         --mat-background-color-rgb: 255, 255, 255;
         --mat-surface-color: #f5f5f5;
         --mat-text-color: #212121;
         --mat-text-color-rgb: 33, 33, 33;
         --mat-secondary-text-color: rgba(33, 33, 33, 0.7);
         --mat-disabled-color: rgba(33, 33, 33, 0.38);
         --mat-disabled-background-color: #e0e0e0;
         --mat-divider-color: rgba(33, 33, 33, 0.12);
         
         /* Card and surface colors */
         --mat-card-background-color: #ffffff;
         --mat-chip-background-color: #e0e0e0;
         --mat-shadow-color: rgba(0, 0, 0, 0.2);
         --mat-disabled-opacity: 0.38;
         
         /* Elevation shadows for light theme */
         --mat-elevation-0: none;
         --mat-elevation-1: 0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(0, 0, 0, 0.14),
             0px 1px 3px 0px rgba(0, 0, 0, 0.12);
         --mat-elevation-2: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14),
             0px 1px 5px 0px rgba(0, 0, 0, 0.12);
         --mat-elevation-3: 0px 3px 3px -2px rgba(0, 0, 0, 0.2), 0px 3px 4px 0px rgba(0, 0, 0, 0.14),
             0px 1px 8px 0px rgba(0, 0, 0, 0.12);
    }

    /* Dark mode adaptation for color scheme theme */
    @media (prefers-color-scheme: dark) {
        body.theme-color-scheme {
             /* Dark theme colors for system dark mode */
             --mat-background-color: #303030;
             --mat-background-color-rgb: 48, 48, 48;
             --mat-surface-color: #424242;
             --mat-text-color: #ffffff;
             --mat-text-color-rgb: 255, 255, 255;
             --mat-secondary-text-color: rgba(255, 255, 255, 0.7);
             --mat-disabled-color: rgba(255, 255, 255, 0.5);
             --mat-disabled-background-color: #616161;
             --mat-divider-color: rgba(255, 255, 255, 0.12);
             
             /* Card and surface colors for dark theme */
             --mat-card-background-color: #424242;
             --mat-chip-background-color: #616161;
             --mat-shadow-color: rgba(0, 0, 0, 0.5);
             --mat-disabled-opacity: 0.5;
             
             /* Elevation shadows for dark theme */
             --mat-elevation-0: none;
             --mat-elevation-1: 0px 2px 1px -1px rgba(0, 0, 0, 0.3), 0px 1px 1px 0px rgba(0, 0, 0, 0.24),
                 0px 1px 3px 0px rgba(0, 0, 0, 0.20);
             --mat-elevation-2: 0px 3px 1px -2px rgba(0, 0, 0, 0.3), 0px 2px 2px 0px rgba(0, 0, 0, 0.24),
                 0px 1px 5px 0px rgba(0, 0, 0, 0.20);
             --mat-elevation-3: 0px 3px 3px -2px rgba(0, 0, 0, 0.3), 0px 3px 4px 0px rgba(0, 0, 0, 0.24),
                 0px 1px 8px 0px rgba(0, 0, 0, 0.20);
        }
    }

    body {
        --mat-autocomplete-background-color: var(--mat-background-color) !important;
    }

    body {
        /* default/primary color */
        --mat-badge-background-color: var(--mat-primary-color) !important;
        --mat-badge-text-color: var(--mat-primary-contrast-color) !important;
        --mat-badge-disabled-state-background-color: var(--mat-disabled-background-color) !important;
        --mat-badge-disabled-state-text-color: var(--mat-disabled-color) !important;

        /* typography */
        --mat-badge-text-font: var(--font-family) !important;
        --mat-badge-text-size: var(--font-size-12) !important;
        --mat-badge-text-weight: var(--font-weight-semibold) !important;
        --mat-badge-small-size-text-size: var(--font-size-9) !important;
        --mat-badge-large-size-text-size: var(--font-size-24) !important;
    }

    .mat-badge-accent {
        /* accent color */
        --mat-badge-background-color: var(--mat-accent-color) !important;
        --mat-badge-text-color: var(--mat-accent-contrast-color) !important;
    }

    .mat-badge-warn {
        /* warn color */
        --mat-badge-background-color: var(--mat-warn-color) !important;
        --mat-badge-text-color: var(--mat-warn-contrast-color) !important;
    }

    body {
        /* border-radius */
        --mat-bottom-sheet-container-shape: var(--mat-border-radius-4) !important;
        /* color */
        --mat-bottom-sheet-container-text-color: var(--mat-text-color) !important;
        --mat-bottom-sheet-container-background-color: var(--mat-background-color) !important;
        /* typography */
        --mat-bottom-sheet-container-text-font: var(--font-family) !important;
        --mat-bottom-sheet-container-text-line-height: var(--line-height-20) !important;
        --mat-bottom-sheet-container-text-size: var(--font-size-14) !important;
        --mat-bottom-sheet-container-text-tracking: 0.0178571429em !important;
        --mat-bottom-sheet-container-text-weight: var(--font-weight-regular) !important;
    }

    body {
        /* typography */
        --mdc-text-button-label-text-font: var(--font-family) !important;
        --mdc-text-button-label-text-size: var(--font-size-14) !important;
        --mdc-text-button-label-text-tracking: 0.0892857143em !important;
        --mdc-text-button-label-text-weight: var(--font-weight-medium) !important;
        --mdc-text-button-label-text-transform: none !important;
    }

    .mat-mdc-button {
        /* default color */
        --mdc-text-button-label-text-color: var(--mat-text-color) !important;
        --mdc-text-button-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mat-text-button-state-layer-color: var(--mat-text-color) !important;
        --mat-text-button-ripple-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;

        /* hover/focus/active opacity */
        --mat-text-button-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-text-button-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-text-button-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
        /* text container */
        --mdc-text-button-container-height: 36px !important;
    }

    .mat-mdc-button.mat-primary {
        /* primary color */
        --mdc-text-button-label-text-color: var(--mat-primary-color) !important;
        --mat-text-button-state-layer-color: var(--mat-primary-color) !important;
        --mat-text-button-ripple-color: rgba(var(--mat-primary-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-button.mat-accent {
        /* accent color */
        --mdc-text-button-label-text-color: var(--mat-accent-color) !important;
        --mat-text-button-state-layer-color: var(--mat-accent-color) !important;
        --mat-text-button-ripple-color: rgba(var(--mat-accent-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-button.mat-warn {
        /* warn color */
        --mdc-text-button-label-text-color: var(--mat-warn-color) !important;
        --mat-text-button-state-layer-color: var(--mat-warn-color) !important;
        --mat-text-button-ripple-color: rgba(var(--mat-warn-color-rgb), var(--mat-hover-opacity)) !important;
    }

    body {
        /* typography */
        --mdc-filled-button-label-text-font: var(--font-family) !important;
        --mdc-filled-button-label-text-size: var(--font-size-14) !important;
        --mdc-filled-button-label-text-tracking: 0.0892857143em !important;
        --mdc-filled-button-label-text-weight: var(--font-weight-medium) !important;
        --mdc-filled-button-label-text-transform: none !important;
    }

    .mat-mdc-unelevated-button {
        /* default color */
        --mdc-filled-button-container-color: var(--mat-background-color) !important;
        --mdc-filled-button-label-text-color: var(--mat-text-color) !important;
        --mdc-filled-button-disabled-container-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-filled-button-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mat-filled-button-state-layer-color: var(--mat-text-color) !important;
        --mat-filled-button-ripple-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;

        /* hover/focus/active opacity */
        --mat-filled-button-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-filled-button-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-filled-button-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
        /* text-container */
        --mdc-filled-button-container-height: 36px !important;
    }

    .mat-mdc-unelevated-button.mat-primary {
        /* primary color */
        --mdc-filled-button-container-color: var(--mat-primary-color) !important;
        --mdc-filled-button-label-text-color: var(--mat-primary-contrast-color) !important;
        --mat-filled-button-state-layer-color: var(--mat-primary-contrast-color) !important;
        --mat-filled-button-ripple-color: rgba(var(--mat-primary-contrast-color), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-unelevated-button.mat-accent {
        /* accent color */
        --mdc-filled-button-container-color: var(--mat-accent-color) !important;
        --mdc-filled-button-label-text-color: var(--mat-accent-contrast-color) !important;
        --mat-filled-button-state-layer-color: var(--mat-accent-contrast-color) !important;
        --mat-filled-button-ripple-color: rgba(var(--mat-accent-contrast-color), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-unelevated-button.mat-warn {
        /* warn color */
        --mdc-filled-button-container-color: var(--mat-warn-color) !important;
        --mdc-filled-button-label-text-color: var(--mat-warn-contrast-color) !important;
        --mat-filled-button-state-layer-color: var(--mat-warn-contrast-color) !important;
        --mat-filled-button-ripple-color: rgba(var(--mat-warn-contrast-color), var(--mat-hover-opacity)) !important;
    }

    body {
        /* typography */
        --mdc-protected-button-label-text-font: var(--font-family) !important;
        --mdc-protected-button-label-text-size: var(--font-size-14) !important;
        --mdc-protected-button-label-text-tracking: 0.0892857143em !important;
        --mdc-protected-button-label-text-weight: var(--font-weight-medium) !important;
        --mdc-protected-button-label-text-transform: none !important;
    }

    .mat-mdc-raised-button {
        /* default color */
        --mdc-protected-button-container-color: var(--mat-background-color) !important;
        --mdc-protected-button-label-text-color: var(--mat-text-color) !important;
        --mdc-protected-button-disabled-container-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-protected-button-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mat-protected-button-state-layer-color: var(--mat-text-color) !important;
        --mat-protected-button-ripple-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;

        /* hover/focus/active opacity */
        --mat-protected-button-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-protected-button-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-protected-button-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;

        /* text-container */
        --mdc-protected-button-container-height: 36px !important;
    }

    .mat-mdc-raised-button.mat-primary {
        /* primary color */
        --mdc-protected-button-container-color: var(--mat-primary-color) !important;
        --mdc-protected-button-label-text-color: var(--mat-primary-contrast-color) !important;
        --mat-protected-button-state-layer-color: var(--mat-primary-contrast-color) !important;
        --mat-protected-button-ripple-color: rgba(var(--mat-primary-contrast-color), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-raised-button.mat-accent {
        /* accent color */
        --mdc-protected-button-container-color: var(--mat-accent-color) !important;
        --mdc-protected-button-label-text-color: var(--mat-accent-contrast-color) !important;
        --mat-protected-button-state-layer-color: var(--mat-accent-contrast-color) !important;
        --mat-protected-button-ripple-color: rgba(var(--mat-accent-contrast-color), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-raised-button.mat-warn {
        /* warn color */
        --mdc-protected-button-container-color: var(--mat-warn-color) !important;
        --mdc-protected-button-label-text-color: var(--mat-warn-contrast-color) !important;
        --mat-protected-button-state-layer-color: var(--mat-warn-contrast-color) !important;
        --mat-protected-button-ripple-color: rgba(var(--mat-warn-contrast-color), var(--mat-hover-opacity)) !important;
    }

    body {
        /* typography */
        --mdc-outlined-button-label-text-font: var(--font-family) !important;
        --mdc-outlined-button-label-text-size: var(--font-size-14) !important;
        --mdc-outlined-button-label-text-tracking: 0.0892857143em !important;
        --mdc-outlined-button-label-text-weight: var(--font-weight-medium) !important;
        --mdc-outlined-button-label-text-transform: none !important;
    }

    .mat-mdc-outlined-button {
        /* default color */
        --mdc-outlined-button-disabled-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-outlined-button-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mdc-outlined-button-label-text-color: var(--mat-text-color) !important;
        --mdc-outlined-button-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-outlined-button-state-layer-color: var(--mat-text-color) !important;
        --mat-outlined-button-ripple-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;

        /* hover/focus/active opacity */
        --mat-outlined-button-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-outlined-button-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-outlined-button-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
        /* text container height */
        --mdc-outlined-button-container-height: 36px !important;
    }

    .mat-mdc-outlined-button.mat-primary {
        /* primary color */
        --mdc-outlined-button-label-text-color: var(--mat-primary-color) !important;
        --mdc-outlined-button-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-outlined-button-state-layer-color: var(--mat-primary-color) !important;
        --mat-outlined-button-ripple-color: rgba(var(--mat-primary-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-outlined-button.mat-accent {
        /* accent color */
        --mdc-outlined-button-label-text-color: var(--mat-accent-color) !important;
        --mdc-outlined-button-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-outlined-button-state-layer-color: var(--mat-accent-color) !important;
        --mat-outlined-button-ripple-color: rgba(var(--mat-accent-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-outlined-button.mat-warn {
        /* warn color */
        --mdc-outlined-button-label-text-color: var(--mat-warn-color) !important;
        --mdc-outlined-button-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-outlined-button-state-layer-color: var(--mat-warn-color) !important;
        --mat-outlined-button-ripple-color: rgba(var(--mat-warn-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-icon-button {
        /* default color */
        --mdc-icon-button-icon-color: var(--mat-text-color) !important;
        --mdc-icon-button-disabled-icon-color: var(--mat-disabled-color) !important;
        --mat-icon-button-state-layer-color: var(--mat-text-color) !important;
        --mat-icon-button-ripple-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;

        /* hover/focus/active opacity */
        --mat-icon-button-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-icon-button-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-icon-button-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
    }

    .mat-mdc-icon-button.mat-primary {
        /* primary color */
        --mdc-icon-button-icon-color: var(--mat-primary-color) !important;
        --mat-icon-button-state-layer-color: var(--mat-primary-color) !important;
        --mat-icon-button-ripple-color: rgba(var(--mat-primary-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-icon-button.mat-accent {
        /* accent color */
        --mdc-icon-button-icon-color: var(--mat-accent-color) !important;
        --mat-icon-button-state-layer-color: var(--mat-accent-color) !important;
        --mat-icon-button-ripple-color: rgba(var(--mat-accent-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-icon-button.mat-warn {
        /* warn color */
        --mdc-icon-button-icon-color: var(--mat-warn-color) !important;
        --mat-icon-button-state-layer-color: var(--mat-warn-color) !important;
        --mat-icon-button-ripple-color: rgba(var(--mat-warn-color-rgb), var(--mat-hover-opacity)) !important;
    }

    .mat-mdc-icon-button.mat-mdc-button-base {
        /* button size */
        --mdc-icon-button-state-layer-size: 48px !important;
    }

    body {
        /* border radius */
        --mdc-fab-container-shape: 50% !important;

        /* icon size */
        --mdc-fab-icon-size: 24px !important;
    }

    body {
        /* default color */
        --mdc-fab-container-color: var(--mat-background-color) !important;
        --mat-fab-foreground-color: var(--mat-text-color) !important;
        --mat-fab-state-layer-color: var(--mat-text-color) !important;
        --mat-fab-ripple-color: rgba(var(--mat-text-color-rgb), var(--mat-hover-opacity)) !important;
        --mat-fab-disabled-state-container-color: rgba(var(--mat-text-color-rgb), 0.12) !important;
        --mat-fab-disabled-state-foreground-color: var(--mat-disabled-color) !important;
        /* hover/focus/active opacity */
        --mat-fab-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-fab-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mat-fab-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
    }

    body .mat-mdc-fab.mat-primary,
    body .mat-mdc-mini-fab.mat-primary {
        /* primary color */
        --mdc-fab-container-color: var(--mat-primary-color) !important;
        --mat-fab-foreground-color: var(--mat-primary-contrast-color) !important;
        --mat-fab-state-layer-color: var(--mat-primary-contrast-color) !important;
        --mat-fab-ripple-color: rgba(var(--mat-primary-contrast-color-rgb), var(--mat-hover-opacity)) !important;
    }

    body .mat-mdc-fab.mat-accent,
    body .mat-mdc-mini-fab.mat-accent {
        /* accent color */
        --mdc-fab-container-color: var(--mat-accent-color) !important;
        --mat-fab-foreground-color: var(--mat-accent-contrast-color) !important;
        --mat-fab-state-layer-color: var(--mat-accent-contrast-color) !important;
        --mat-fab-ripple-color: rgba(var(--mat-accent-contrast-color-rgb), var(--mat-hover-opacity)) !important;
    }

    body .mat-mdc-fab.mat-warn,
    body .mat-mdc-mini-fab.mat-warn {
        /* warn color */
        --mdc-fab-container-color: var(--mat-warn-color) !important;
        --mat-fab-foreground-color: var(--mat-warn-contrast-color) !important;
        --mat-fab-state-layer-color: var(--mat-warn-contrast-color) !important;
        --mat-fab-ripple-color: rgba(var(--mat-warn-contrast-color-rgb), var(--mat-hover-opacity)) !important;
    }

    body {
        --mdc-extended-fab-label-text-font: var(--font-family) !important;
        --mdc-extended-fab-label-text-size: var(--font-size-14) !important;
        --mdc-extended-fab-label-text-tracking: 0.0892857143em !important;
        --mdc-extended-fab-label-text-weight: var(--font-weight-medium) !important;
    }

    body {
        /* size */
        --mat-legacy-button-toggle-height: 36px !important;
        --mat-standard-button-toggle-height: 48px !important;
        /* border-radius */
        --mat-legacy-button-toggle-shape: 2px !important;
        --mat-standard-button-toggle-shape: 4px !important;

        /* opacity */
        --mat-legacy-button-toggle-focus-state-layer-opacity: 1 !important;
        --mat-standard-button-toggle-hover-state-layer-opacity: 0.04 !important;
        --mat-standard-button-toggle-focus-state-layer-opacity: 0.12 !important;
        /* color */
        --mat-legacy-button-toggle-text-color: rgba(var(--mat-text-color-rgb), 0.5) !important;
        --mat-legacy-button-toggle-state-layer-color: rgba(var(--mat-text-color-rgb), 0.12) !important;
        --mat-legacy-button-toggle-selected-state-text-color: rgba(var(--mat-text-color-rgb), 0.7) !important;
        --mat-legacy-button-toggle-selected-state-background-color: var(--mat-surface-color) !important;
        --mat-legacy-button-toggle-disabled-state-text-color: var(--mat-disabled-color) !important;
        --mat-legacy-button-toggle-disabled-state-background-color: var(--mat-background-color) !important;
        --mat-legacy-button-toggle-disabled-selected-state-background-color: var(--mat-background-color) !important;
        --mat-standard-button-toggle-text-color: var(--mat-text-color) !important;
        --mat-standard-button-toggle-background-color: var(--mat-background-color) !important;
        --mat-standard-button-toggle-state-layer-color: var(--mat-text-color) !important;
        --mat-standard-button-toggle-selected-state-background-color: var(--mat-surface-color) !important;
        --mat-standard-button-toggle-selected-state-text-color: var(--mat-text-color) !important;
        --mat-standard-button-toggle-disabled-state-text-color: var(--mat-disabled-color) !important;
        --mat-standard-button-toggle-disabled-state-background-color: var(--mat-background-color) !important;
        --mat-standard-button-toggle-disabled-selected-state-text-color: var(--mat-text-color) !important;
        --mat-standard-button-toggle-disabled-selected-state-background-color: var(--mat-background-color) !important;
        --mat-standard-button-toggle-divider-color: rgba(var(--mat-text-color-rgb), 0.12) !important;
        /* typography */
        --mat-legacy-button-toggle-text-font: var(--font-family) !important;
        --mat-standard-button-toggle-text-font: var(--font-family) !important;
    }

    body {
        /* border-radius */
        --mdc-elevated-card-container-shape: var(--border-radius-4) !important;
        --mdc-outlined-card-container-shape: var(--border-radius-4) !important;

        /* width */
        --mdc-outlined-card-outline-width: 1px !important;

        /* colors */
        --mdc-elevated-card-container-color: var(--mat-card-background-color) !important;
        --mdc-elevated-card-container-elevation: var(--mat-elevation-2) !important;
        --mdc-elevated-card-container-shadow-color: var(--mat-shadow-color) !important;
        --mdc-outlined-card-container-color: var(--mat-card-background-color) !important;
        --mdc-outlined-card-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-outlined-card-container-elevation: var(--mat-elevation-0) !important;
        --mat-card-subtitle-text-color: rgba(var(--mat-text-color), 0.7) !important;

        /* typography */
        --mat-card-title-text-font: var(--font-family) !important;
        --mat-card-title-text-line-height: var(--line-height-32) !important;
        --mat-card-title-text-size: var(--font-size-20) !important;
        --mat-card-title-text-tracking: 0.0125em !important;
        --mat-card-title-text-weight: var(--font-weight-medium) !important;
        --mat-card-subtitle-text-font: var(--font-family) !important;
        --mat-card-subtitle-text-line-height: var(--line-height-22) !important;
        --mat-card-subtitle-text-size: var(--font-size-14) !important;
        --mat-card-subtitle-text-tracking: 0.0071428571em !important;
        --mat-card-subtitle-text-weight: var(--font-weight-medium) !important;
    }

    body {
        /* size */
        --mdc-checkbox-state-layer-size: 40px !important;

        /* hover/focus/active opacity */
        --mdc-checkbox-selected-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-checkbox-selected-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mdc-checkbox-selected-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
        --mdc-checkbox-unselected-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-checkbox-unselected-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mdc-checkbox-unselected-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;

        /* default/accent color */
        --mdc-checkbox-disabled-selected-checkmark-color: var(--mat-accent-contrast-color) !important;
        --mdc-checkbox-disabled-selected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-disabled-unselected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-selected-checkmark-color: var(--mat-accent-contrast-color) !important;
        --mdc-checkbox-selected-focus-icon-color: var(--mat-accent-color) !important;
        --mdc-checkbox-selected-hover-icon-color: var(--mat-accent-color) !important;
        --mdc-checkbox-selected-icon-color: var(--mat-accent-color) !important;
        --mdc-checkbox-selected-pressed-icon-color: var(--mat-accent-color) !important;
        --mdc-checkbox-unselected-focus-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-icon-color: rgba(var(--mat-text-color-rgb), 0.54) !important;
        --mdc-checkbox-unselected-pressed-icon-color: rgba(var(--mat-text-color-rgb), 0.54) !important;
        --mdc-checkbox-selected-focus-state-layer-color: var(--mat-accent-color) !important;
        --mdc-checkbox-selected-hover-state-layer-color: var(--mat-accent-color) !important;
        --mdc-checkbox-selected-pressed-state-layer-color: var(--mat-accent-color) !important;
        --mdc-checkbox-unselected-focus-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-pressed-state-layer-color: var(--mat-text-color) !important;
    }

    .mat-mdc-checkbox.mat-primary {
        /* primary color */
        --mdc-checkbox-disabled-selected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-disabled-unselected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-selected-checkmark-color: var(--mat-primary-contrast-color) !important;
        --mdc-checkbox-selected-focus-icon-color: var(--mat-primary-color) !important;
        --mdc-checkbox-selected-hover-icon-color: var(--mat-primary-color) !important;
        --mdc-checkbox-selected-icon-color: var(--mat-primary-color) !important;
        --mdc-checkbox-selected-pressed-icon-color: var(--mat-primary-color) !important;
        --mdc-checkbox-unselected-focus-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-checkbox-unselected-pressed-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-checkbox-selected-focus-state-layer-color: var(--mat-primary-color) !important;
        --mdc-checkbox-selected-hover-state-layer-color: var(--mat-primary-color) !important;
        --mdc-checkbox-selected-pressed-state-layer-color: var(--mat-primary-color) !important;
        --mdc-checkbox-unselected-focus-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-pressed-state-layer-color: var(--mat-text-color) !important;
    }

    .mat-mdc-checkbox.mat-warn {
        /* warn color */
        --mdc-checkbox-disabled-selected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-disabled-unselected-icon-color: var(--mat-disabled-color) !important;
        --mdc-checkbox-selected-checkmark-color: var(--mat-warn-contrast-color) !important;
        --mdc-checkbox-selected-focus-icon-color: var(--mat-warn-color) !important;
        --mdc-checkbox-selected-hover-icon-color: var(--mat-warn-color) !important;
        --mdc-checkbox-selected-icon-color: var(--mat-warn-color) !important;
        --mdc-checkbox-selected-pressed-icon-color: var(--mat-warn-color) !important;
        --mdc-checkbox-unselected-focus-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-icon-color: rgba(var(--mat-text-color-rgb), 0.54) !important;
        --mdc-checkbox-unselected-pressed-icon-color: rgba(var(--mat-text-color-rgb), 0.54) !important;
        --mdc-checkbox-selected-focus-state-layer-color: var(--mat-warn-color) !important;
        --mdc-checkbox-selected-hover-state-layer-color: var(--mat-warn-color) !important;
        --mdc-checkbox-selected-pressed-state-layer-color: var(--mat-warn-color) !important;
        --mdc-checkbox-unselected-focus-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-hover-state-layer-color: var(--mat-text-color) !important;
        --mdc-checkbox-unselected-pressed-state-layer-color: var(--mat-text-color) !important;
    }

    .mat-mdc-standard-chip {
        /* shape */
        --mdc-chip-container-shape-family: rounded !important;
        --mdc-chip-container-shape-radius: var(--border-radius-16) !important;
        --mdc-chip-with-avatar-avatar-shape-family: rounded !important;
        --mdc-chip-with-avatar-avatar-shape-radius: 14px 14px 14px 14px !important;
        --mdc-chip-with-avatar-avatar-size: 28px !important;
        --mdc-chip-with-icon-icon-size: 18px !important;

        /* color */
        --mdc-chip-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mdc-chip-elevated-container-color: var(--mat-surface-color) !important;
        --mdc-chip-elevated-disabled-container-color: var(--mat-surface-color) !important;
        --mdc-chip-focus-state-layer-color: var(--mat-text-color) !important;
        --mdc-chip-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-chip-label-text-color: var(--mat-text-color) !important;
        --mdc-chip-with-icon-icon-color: var(--mat-text-color) !important;
        --mdc-chip-with-icon-disabled-icon-color: var(--mat-disabled-color) !important;
        --mdc-chip-with-icon-selected-icon-color: var(--mat-text-color) !important;
        --mdc-chip-with-trailing-icon-disabled-trailing-icon-color: var(--mat-disabled-color) !important;
        --mdc-chip-with-trailing-icon-trailing-icon-color: var(--mat-text-color) !important;
    }

    .mat-mdc-standard-chip.mat-mdc-chip-selected.mat-primary,
    .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mat-primary {
        /* primary color */
        --mdc-chip-disabled-label-text-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-elevated-container-color: var(--mat-primary-color) !important;
        --mdc-chip-elevated-disabled-container-color: var(--mat-primary-color) !important;
        --mdc-chip-focus-state-layer-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-chip-label-text-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-with-icon-icon-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-with-icon-disabled-icon-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-with-icon-selected-icon-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-with-trailing-icon-disabled-trailing-icon-color: var(--mat-primary-contrast-color) !important;
        --mdc-chip-with-trailing-icon-trailing-icon-color: var(--mat-primary-contrast-color) !important;
    }

    .mat-mdc-standard-chip.mat-mdc-chip-selected.mat-accent,
    .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mat-accent {
        /* default color */
        --mdc-chip-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mdc-chip-elevated-container-color: var(--mat-chip-background-color) !important;
        --mdc-chip-elevated-container-elevation: var(--mat-elevation-1) !important;
        --mdc-chip-elevated-container-shadow-color: var(--mat-shadow-color) !important;
        --mdc-chip-elevated-disabled-container-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-chip-elevated-disabled-container-elevation: var(--mat-elevation-0) !important;
        --mdc-chip-elevated-disabled-container-opacity: var(--mat-disabled-opacity) !important;
        --mdc-chip-elevated-focus-container-elevation: var(--mat-elevation-1) !important;
        --mdc-chip-elevated-hover-container-elevation: var(--mat-elevation-1) !important;
        --mdc-chip-elevated-pressed-container-elevation: var(--mat-elevation-1) !important;
        --mdc-chip-flat-disabled-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-chip-flat-disabled-outline-opacity: var(--mat-disabled-opacity) !important;
        --mdc-chip-flat-outline-color: rgba(var(--mat-text-color), 0.12) !important;
        --mdc-chip-flat-outline-width: 1px !important;
        --mdc-chip-label-text-color: var(--mat-text-color) !important;
        --mdc-chip-with-icon-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-chip-with-trailing-icon-trailing-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-chip-with-icon-selected-icon-color: var(--mat-text-color) !important;
        --mdc-chip-with-trailing-icon-disabled-trailing-icon-color: var(--mat-text-color) !important;
        --mdc-chip-with-trailing-icon-trailing-icon-color: var(--mat-text-color) !important;
    }

    .mat-mdc-chip.mat-mdc-standard-chip {
        /* size */
        --mdc-chip-container-height: 32px !important;
        --mdc-chip-with-avatar-avatar-size: 24px !important;
        --mdc-chip-with-avatar-avatar-shape-radius: 50% !important;
        --mdc-chip-text-label-text-size: var(--font-size-14) !important;
        --mdc-chip-text-label-text-weight: var(--font-weight-medium) !important;
        --mdc-chip-text-label-text-font: var(--font-family) !important;
        --mdc-chip-label-text-font: var(--font-family) !important;
        --mdc-chip-label-text-line-height: var(--line-height-20) !important;
        --mdc-chip-label-text-size: var(--font-size-14) !important;
        --mdc-chip-label-text-tracking: 0.0178571429em !important;
        --mdc-chip-label-text-weight: var(--font-weight-regular) !important;
    }

    body {
        /* default/primary color */
        --mat-datepicker-calendar-date-selected-state-text-color: var(--mat-primary-contrast-color) !important;
        --mat-datepicker-calendar-date-selected-state-background-color: var(--mat-primary-color) !important;
        --mat-datepicker-calendar-date-selected-disabled-state-background-color: rgba(var(--mat-primary-color-rgb), 0.4) !important;
        --mat-datepicker-calendar-date-today-selected-state-outline-color: var(--mat-primary-contrast-color) !important;
        --mat-datepicker-calendar-date-focus-state-background-color: rgba(var(--mat-primary-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-hover-state-background-color: rgba(var(--mat-primary-color-rgb), 0.3) !important;
        --mat-datepicker-toggle-active-state-icon-color: var(--mat-accent-color) !important;
        --mat-datepicker-calendar-date-in-range-state-background-color: rgba(var(--mat-accent-color-rgb), 0.2) !important;
        --mat-datepicker-calendar-date-in-comparison-range-state-background-color: rgba(var(--mat-warn-color-rgb), 0.2) !important;
        --mat-datepicker-calendar-date-in-overlap-range-state-background-color: rgba(var(--mat-success-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color: var(--mat-success-color) !important;
        --mat-datepicker-toggle-icon-color: var(--mat-text-color) !important;
        --mat-datepicker-calendar-body-label-text-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-datepicker-calendar-period-button-text-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-datepicker-calendar-navigation-button-icon-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-datepicker-calendar-header-divider-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-datepicker-calendar-header-text-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-datepicker-calendar-date-today-outline-color: rgba(var(--mat-text-color-rgb), 0.5) !important;
        --mat-datepicker-calendar-table-header-text-color: rgba(var(--mat-text-color), 0.5) !important;
        --mat-datepicker-calendar-date-text-color: var(--mat-text-color) !important;
        --mat-datepicker-calendar-date-outline-color: var(--mat-transparent-color) !important;
        --mat-datepicker-calendar-date-disabled-state-text-color: var(--mat-disabled-color) !important;
        --mat-datepicker-calendar-date-preview-state-outline-color: rgba(var(--mat-primary-color-rgb), 0.24) !important;
        --mat-datepicker-calendar-date-today-outline-color: rgba(var(--mat-text-color), 0.5) !important;
        --mat-datepicker-range-input-disabled-state-separator-color: var(--mat-disabled-color) !important;
        --mat-datepicker-range-input-disabled-state-text-color: var(--mat-disabled-color) !important;
        --mat-datepicker-calendar-container-background-color: var(--mat-background-color) !important;
        --mat-datepicker-calendar-container-text-color: var(--mat-text-color) !important;

        /* typography */
        --mat-datepicker-calendar-text-font: var(--font-family) !important;
        --mat-datepicker-calendar-text-size: var(--font-size-13) !important;
        --mat-datepicker-calendar-body-label-text-size: var(--font-size-14) !important;
        --mat-datepicker-calendar-period-button-text-font: var(--font-family) !important;
        --mat-datepicker-calendar-period-button-text-size: var(--font-size-14) !important;
        --mat-datepicker-calendar-period-button-text-weight: var(--font-weight-medium) !important;
        --mat-datepicker-calendar-header-text-font: var(--font-family) !important;
        --mat-datepicker-calendar-header-text-size: var(--font-size-11) !important;
        --mat-datepicker-calendar-header-text-weight: var(--font-weight-regular) !important;
    }

    .mat-datepicker-content.mat-accent {
        /* accent color */
        --mat-datepicker-calendar-date-selected-state-text-color: var(--mat-accent-contrast-color) !important;
        --mat-datepicker-calendar-date-selected-state-background-color: var(--mat-accent-color) !important;
        --mat-datepicker-calendar-date-selected-disabled-state-background-color: rgba(var(--mat-accent-color-rgb), 0.4) !important;
        --mat-datepicker-calendar-date-today-selected-state-outline-color: var(--mat-accent-contrast-color) !important;
        --mat-datepicker-calendar-date-focus-state-background-color: rgba(var(--mat-accent-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-hover-state-background-color: rgba(var(--mat-accent-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-in-range-state-background-color: rgba(var(--mat-accent-color-rgb), 0.2) !important;
        --mat-datepicker-calendar-date-in-comparison-range-state-background-color: rgba(var(--mat-warn-color-rgb), 0.2) !important;
        --mat-datepicker-calendar-date-in-overlap-range-state-background-color: rgba(var(--mat-success-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color: var(--mat-success-color) !important;
    }

    .mat-datepicker-content.mat-warn {
        /* warn color */
        --mat-datepicker-calendar-date-selected-state-text-color: var(--mat-warn-contrast-color) !important;
        --mat-datepicker-calendar-date-selected-state-background-color: var(--mat-warn-color) !important;
        --mat-datepicker-calendar-date-selected-disabled-state-background-color: rgba(var(--mat-warn-color-rgb), 0.4) !important;
        --mat-datepicker-calendar-date-today-selected-state-outline-color: var(--mat-warn-contrast-color) !important;
        --mat-datepicker-calendar-date-focus-state-background-color: rgba(var(--mat-warn-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-hover-state-background-color: rgba(var(--mat-warn-color-rgb), 0.3) !important;
        --mat-datepicker-toggle-active-state-icon-color: var(--mat-warn-color) !important;
        --mat-datepicker-calendar-date-in-range-state-background-color: rgba(var(--mat-warn-color-rgb), 0.2) !important;
        --mat-datepicker-calendar-date-in-overlap-range-state-background-color: rgba(var(--mat-success-color-rgb), 0.3) !important;
        --mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color: var(--mat-success-color) !important;
    }

    .mat-datepicker-toggle-active.mat-accent {
        /* accent color */
        --mat-datepicker-toggle-active-state-icon-color: var(--mat-accent-color) !important;
    }

    .mat-datepicker-toggle-active.mat-warn {
        /* warn color */
        --mat-datepicker-toggle-active-state-icon-color: var(--mat-warn-color) !important;
    }

    .mat-calendar-controls .mat-mdc-icon-button.mat-mdc-button-base {
        /* icon size */
        --mdc-icon-button-state-layer-size: 40px !important;
    }

    body {
        /* shadows */
        --mdc-dialog-container-elevation-shadow: var(--mat-elevation-24) !important;
        --mdc-dialog-container-shadow-color: var(--mat-shadow-color) !important;

        /* border-radius */
        --mdc-dialog-container-shape: var(--border-radius-4) !important;

        /* colors */
        --mdc-dialog-container-color: var(--mat-dialog-background-color) !important;
        --mdc-dialog-subhead-color: var(--mat-text-color) !important;
        --mdc-dialog-supporting-text-color: rgba(var(--mat-text-color), 0.6) !important;

        /* typography */
        --mdc-dialog-headline-font: var(--font-family) !important;
        --mdc-dialog-headline-line-height: var(--line-height-32) !important;
        --mdc-dialog-headline-size: var(--font-size-24) !important;
        --mdc-dialog-headline-weight: var(--font-weight-regular) !important;
        --mdc-dialog-supporting-text-font: var(--font-family) !important;
        --mdc-dialog-supporting-text-line-height: var(--line-height-20) !important;
        --mdc-dialog-supporting-text-size: var(--font-size-14) !important;
        --mdc-dialog-supporting-text-weight: var(--font-weight-regular) !important;
        --mdc-dialog-supporting-text-tracking: 0.0178571429em !important;
    }

    body {
        --mat-divider-width: 1px !important;
        --mat-divider-color: rgba(var(--mat-text-color), 0.12) !important;
    }

    body {
        /* border radius */
        --mat-expansion-container-shape: var(--border-radius-4) !important;
        /* colors */
        --mat-expansion-container-background-color: var(--mat-background-color) !important;
        --mat-expansion-container-text-color: var(--mat-text-color) !important;
        --mat-expansion-header-disabled-state-text-color: var(--mat-disabled-color) !important;
        --mat-expansion-header-text-color: var(--mat-text-color) !important;
        --mat-expansion-header-description-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-expansion-header-indicator-color: rgba(var(--mat-text-color), 0.54) !important;
        /* height */
        --mat-expansion-header-collapsed-state-height: 48px !important;
        --mat-expansion-header-expanded-state-height: 64px !important;
        /* typography */
        --mat-expansion-header-text-font: var(--font-family) !important;
        --mat-expansion-header-text-size: var(--font-size-15) !important;
        --mat-expansion-header-text-weight: var(--font-weight-regular) !important;
        --mat-expansion-container-text-font: var(--font-family) !important;
        --mat-expansion-container-text-line-height: var(--line-height-20) !important;
        --mat-expansion-container-text-size: var(--font-size-14) !important;
        --mat-expansion-container-text-tracking: 0.0178571429em !important;
        --mat-expansion-container-text-weight: var(--font-weight-regular) !important;
    }

    body {
        /* default/primary color */
        --mat-form-field-focus-select-arrow-color: var(--mat-primary-color) !important;
        --mat-form-field-disabled-input-text-placeholder-color: var(--mat-disabled-color) !important;
        --mat-form-field-state-layer-color: var(--mat-text-color) !important;
        --mat-form-field-error-text-color: var(--mat-warn-color) !important;
        --mat-form-field-select-option-text-color: var(--mat-text-color) !important;
        --mat-form-field-select-disabled-option-text-color: var(--mat-disabled-color) !important;
        --mat-form-field-enabled-select-arrow-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-form-field-disabled-select-arrow-color: var(--mat-disabled-color) !important;
        --mat-form-field-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mat-form-field-focus-state-layer-opacity: var(--mat-focus-opacity) !important;

        /* size */
        --mat-form-field-container-height: 56px !important;
        --mat-form-field-filled-label-display: block !important;
        --mat-form-field-container-vertical-padding: 16px !important;
        --mat-form-field-filled-with-label-container-padding-top: 24px !important;
        --mat-form-field-filled-with-label-container-padding-bottom: 8px !important;

        /* colors */
        --mat-form-field-container-text-color: var(--mat-text-color) !important;
        --mat-form-field-disabled-input-text-color: var(--mat-disabled-color) !important;
        --mat-form-field-input-text-placeholder-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-form-field-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-form-field-subscript-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-form-field-outlined-label-text-populated-size: var(--font-size-12) !important;
        --mat-form-field-outlined-label-text-populated-weight: var(--font-weight-regular) !important;
        --mat-form-field-subscript-text-font: var(--font-family) !important;
        --mat-form-field-subscript-text-line-height: var(--line-height-20) !important;
        --mat-form-field-subscript-text-size: var(--font-size-12) !important;
        --mat-form-field-subscript-text-weight: var(--font-weight-regular) !important;
        --mat-form-field-subscript-text-tracking: 0.0333333333em !important;
    }

    .mat-mdc-form-field.mat-accent {
        /* accent color */
        --mat-form-field-focus-select-arrow-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-form-field.mat-warn {
        /* warn color */
        --mat-form-field-focus-select-arrow-color: var(--mat-warn-color) !important;
    }

    body {
        /* size */
        --mdc-filled-text-field-active-indicator-height: 1px !important;
        --mdc-filled-text-field-focus-active-indicator-height: 2px !important;
        --mdc-filled-text-field-container-shape: var(--border-radius-4) !important;

        /* primary/default color */
        --mdc-filled-text-field-caret-color: var(--mat-primary-color) !important;
        --mdc-filled-text-field-focus-active-indicator-color: var(--mat-primary-color) !important;
        --mdc-filled-text-field-focus-label-text-color: var(--mat-primary-color) !important;
        --mdc-filled-text-field-container-color: var(--mat-form-field-background-color) !important;
        --mdc-filled-text-field-disabled-container-color: var(--mat-form-field-disabled-background-color) !important;
        --mdc-filled-text-field-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mdc-filled-text-field-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mdc-filled-text-field-input-text-color: var(--mat-text-color) !important;
        --mdc-filled-text-field-disabled-input-text-color: var(--mat-disabled-color) !important;
        --mdc-filled-text-field-input-text-placeholder-color: rgba(var(--mat-text-color), 0.6) !important;
        --mdc-filled-text-field-error-focus-label-text-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-error-label-text-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-error-caret-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-active-indicator-color: rgba(var(--mat-text-color), 0.42) !important;
        --mdc-filled-text-field-disabled-active-indicator-color: rgba(var(--mat-text-color), 0.06) !important;
        --mdc-filled-text-field-hover-active-indicator-color: var(--mat-text-color) !important;
        --mdc-filled-text-field-error-active-indicator-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-error-focus-active-indicator-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-error-hover-active-indicator-color: var(--mat-warn-color) !important;

        /* typography */
        --mdc-filled-text-field-label-text-font: var(--font-family) !important;
        --mdc-filled-text-field-label-text-size: var(--font-size-16) !important;
        --mdc-filled-text-field-label-text-tracking: 0.03125em !important;
        --mdc-filled-text-field-label-text-weight: var(--font-weight-regular) !important;
    }

    .mat-mdc-form-field.mat-accent {
        /* accent color */
        --mdc-filled-text-field-caret-color: var(--mat-accent-color) !important;
        --mdc-filled-text-field-focus-active-indicator-color: var(--mat-accent-color) !important;
        --mdc-filled-text-field-focus-label-text-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-form-field.mat-warn {
        /* warn color */
        --mdc-filled-text-field-caret-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-focus-active-indicator-color: var(--mat-warn-color) !important;
        --mdc-filled-text-field-focus-label-text-color: var(--mat-warn-color) !important;
    }

    body {
        /* outline size */
        --mdc-outlined-text-field-outline-width: 1px !important;
        --mdc-outlined-text-field-focus-outline-width: 2px !important;

        /* border-radius */
        --mdc-outlined-text-field-container-shape: var(--border-radius-4) !important;

        /* primary/default color */
        --mdc-outlined-text-field-caret-color: var(--mat-primary-color) !important;
        --mdc-outlined-text-field-focus-outline-color: var(--mat-primary-color) !important;
        --mdc-outlined-text-field-focus-label-text-color: var(--mat-primary-color) !important;
        --mdc-outlined-text-field-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mdc-outlined-text-field-disabled-label-text-color: var(--mat-disabled-color) !important;
        --mdc-outlined-text-field-input-text-color: var(--mat-text-color) !important;
        --mdc-outlined-text-field-disabled-input-text-color: var(--mat-disabled-color) !important;
        --mdc-outlined-text-field-input-text-placeholder-color: rgba(var(--mat-text-color), 0.6) !important;
        --mdc-outlined-text-field-error-caret-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-error-focus-label-text-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-error-label-text-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-outline-color: rgba(var(--mat-text-color), 0.38) !important;
        --mdc-outlined-text-field-disabled-outline-color: rgba(var(--mat-text-color), 0.06) !important;
        --mdc-outlined-text-field-hover-outline-color: var(--mat-text-color) !important;
        --mdc-outlined-text-field-error-focus-outline-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-error-hover-outline-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-error-outline-color: var(--mat-warn-color) !important;

        /* typography */
        --mdc-outlined-text-field-label-text-font: var(--font-family) !important;
        --mdc-outlined-text-field-label-text-size: var(--font-size-16) !important;
        --mdc-outlined-text-field-label-text-tracking: 0.03125em !important;
        --mdc-outlined-text-field-label-text-weight: var(--font-weight-regular) !important;
    }

    .mat-mdc-form-field.mat-accent {
        /* accent color */
        --mdc-outlined-text-field-caret-color: var(--mat-accent-color) !important;
        --mdc-outlined-text-field-focus-outline-color: var(--mat-accent-color) !important;
        --mdc-outlined-text-field-focus-label-text-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-form-field.mat-warn {
        /* warn color */
        --mdc-outlined-text-field-caret-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-focus-outline-color: var(--mat-warn-color) !important;
        --mdc-outlined-text-field-focus-label-text-color: var(--mat-warn-color) !important;
    }

    body {
        /* font-size */
        --mat-grid-list-tile-header-primary-text-size: var(--font-size-14) !important;
        --mat-grid-list-tile-header-secondary-text-size: var(--font-size-12) !important;
        --mat-grid-list-tile-footer-primary-text-size: var(--font-size-14) !important;
        --mat-grid-list-tile-footer-secondary-text-size: var(--font-size-12) !important;
    }

    .mat-icon.mat-primary {
        --mat-icon-color: var(--mat-primary-color) !important;
    }

    .mat-icon.mat-accent {
        --mat-icon-color: var(--mat-accent-color) !important;
    }

    .mat-icon.mat-warn {
        --mat-icon-color: var(--mat-warn-color) !important;
    }

    body {
        /* height */
        --mdc-list-list-item-one-line-container-height: 48px !important;
        --mdc-list-list-item-two-line-container-height: 64px !important;
        --mdc-list-list-item-three-line-container-height: 88px !important;

        /* shape */
        --mdc-list-list-item-container-shape: 0 !important;
        --mdc-list-list-item-leading-avatar-shape: 50% !important;

        /* icon size */
        --mdc-list-list-item-leading-icon-size: 24px !important;
        --mdc-list-list-item-leading-avatar-size: 40px !important;
        --mdc-list-list-item-trailing-icon-size: 24px !important;

        /* opacity */
        --mdc-list-list-item-disabled-state-layer-opacity: 0 !important;
        --mdc-list-list-item-disabled-label-text-opacity: 0.38 !important;
        --mdc-list-list-item-disabled-leading-icon-opacity: 0.38 !important;
        --mdc-list-list-item-disabled-trailing-icon-opacity: var(--mat-disabled-opacity) !important;
        --mdc-list-list-item-hover-state-layer-opacity: var(--mat-hover-opacity) !important;

        /* colors */
        --mdc-list-list-item-trailing-supporting-text-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-list-list-item-trailing-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-list-list-item-selected-trailing-icon-color: var(--mat-primary-color) !important;
        --mdc-list-list-item-disabled-state-layer-color: var(--mat-transparent-color) !important;
        --mdc-list-list-item-disabled-state-layer-opacity: 0 !important;
        --mdc-list-list-item-disabled-label-text-opacity: var(--mat-disabled-opacity) !important;
        --mdc-list-list-item-disabled-leading-icon-opacity: var(--mat-disabled-opacity) !important;
        --mdc-list-list-item-label-text-color: var(--mat-text-color) !important;
        --mdc-list-list-item-supporting-text-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-list-list-item-leading-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-list-list-item-hover-state-layer-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;
        --mdc-list-list-item-hover-state-layer-opacity: 1 !important;
        --mdc-list-list-item-focus-state-layer-color: rgba(var(--mat-text-color), var(--mat-focus-opacity)) !important;
        --mdc-list-list-item-focus-state-layer-opacity: 1 !important;

        /* optgroup typography */
        --mat-optgroup-label-text-font: var(--font-family) !important;
        --mat-optgroup-label-text-line-height: var(--line-height-20) !important;
        --mat-optgroup-label-text-size: var(--font-size-14) !important;
        --mat-optgroup-label-text-tracking: 0.0178571429em !important;
        --mat-optgroup-label-text-weight: var(--font-weight-regular) !important;
    }

    body {
        /* typography */
        --mdc-list-list-item-label-text-font: var(--font-family) !important;
        --mdc-list-list-item-label-text-line-height: var(--line-height-24) !important;
        --mdc-list-list-item-label-text-size: var(--font-size-16) !important;
        --mdc-list-list-item-label-text-tracking: 0.03125em !important;
        --mdc-list-list-item-label-text-weight: var(--font-weight-regular) !important;
        --mdc-list-list-item-supporting-text-font: var(--font-family) !important;
        --mdc-list-list-item-supporting-text-line-height: var(--line-height-20) !important;
        --mdc-list-list-item-supporting-text-size: var(--font-size-14) !important;
        --mdc-list-list-item-supporting-text-tracking: 0.0178571429em !important;
        --mdc-list-list-item-supporting-text-weight: var(--font-weight-regular) !important;
        --mdc-list-list-item-trailing-supporting-text-font: var(--font-family) !important;
        --mdc-list-list-item-trailing-supporting-text-line-height: var(--line-height-20) !important;
        --mdc-list-list-item-trailing-supporting-text-size: var(--font-size-14) !important;
        --mdc-list-list-item-trailing-supporting-text-tracking: 0.0178571429em !important;
        --mdc-list-list-item-trailing-supporting-text-weight: var(--font-weight-regular) !important;

        /* color */
        --mat-paginator-container-text-color: var(--mat-text-color) !important;
        --mat-paginator-container-background-color: var(--mat-background-color) !important;
        --mat-paginator-enabled-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-paginator-disabled-icon-color: rgba(var(--mat-text-color), 0.12) !important;

        /* size */
        --mat-paginator-container-size: 56px !important;

        /* container typography */
        --mat-paginator-container-text-font: var(--font-family) !important;
        --mat-paginator-container-text-line-height: var(--line-height-20) !important;
        --mat-paginator-container-text-size: var(--font-size-12) !important;
        --mat-paginator-container-text-tracking: 0.0333333333em !important;
        --mat-paginator-container-text-weight: var(--font-weight-regular) !important;
        --mat-paginator-select-trigger-text-size: var(--font-size-12) !important;
    }

    .mat-mdc-paginator {
        /* page selection input */
        --mat-form-field-container-height: 40px !important;
        --mat-form-field-filled-label-display: none !important;
        --mat-form-field-container-vertical-padding: 8px !important;
        --mat-form-field-filled-with-label-container-padding-top: 8px !important;
        --mat-form-field-filled-with-label-container-padding-bottom: 8px !important;
    }

    body {
        /* size */
        --mdc-linear-progress-active-indicator-height: 4px !important;
        --mdc-linear-progress-track-height: 4px !important;

        /* border-radius */
        --mdc-linear-progress-track-shape: 0 !important;
    }

    .mat-mdc-progress-bar {
        /* default/primary color */
        --mdc-linear-progress-active-indicator-color: var(--mat-primary-color) !important;
        --mdc-linear-progress-track-color: rgba(var(--mat-primary-color-rgb), 0.25) !important;
    }

    .mat-mdc-progress-bar.mat-accent {
        /* accent color */
        --mdc-linear-progress-active-indicator-color: var(--mat-accent-color) !important;
        --mdc-linear-progress-track-color: rgba(var(--mat-accent-color-rgb), 0.25) !important;
    }

    .mat-mdc-progress-bar.mat-warn {
        /* warn color */
        --mdc-linear-progress-active-indicator-color: var(--mat-warn-color) !important;
        --mdc-linear-progress-track-color: rgba(var(--mat-warn-color-rgb), 0.25) !important;
    }

    body {
        --mdc-circular-progress-active-indicator-width: 4px !important;
        --mdc-circular-progress-size: 48px !important;
        --mdc-circular-progress-active-indicator-color: var(--mat-primary-color) !important;
    }

    .mat-mdc-progress-spinner.mat-accent {
        --mdc-circular-progress-active-indicator-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-progress-spinner.mat-warn {
        --mdc-circular-progress-active-indicator-color: var(--mat-warn-color) !important;
    }

    .mat-primary {
        --mat-full-pseudo-checkbox-selected-icon-color: var(--mat-primary-color) !important;
        --mat-full-pseudo-checkbox-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-unselected-icon-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-full-pseudo-checkbox-disabled-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-disabled-unselected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-full-pseudo-checkbox-disabled-selected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-minimal-pseudo-checkbox-selected-checkmark-color: var(--mat-primary-color) !important;
        --mat-minimal-pseudo-checkbox-disabled-selected-checkmark-color: rgba(
            var(--mat-text-color),
            var(--mat-disabled-opacity)
        ) !important;
    }

    .mat-accent {
        --mat-full-pseudo-checkbox-selected-icon-color: var(--mat-accent-color) !important;
        --mat-full-pseudo-checkbox-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-unselected-icon-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-full-pseudo-checkbox-disabled-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-disabled-unselected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-full-pseudo-checkbox-disabled-selected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-minimal-pseudo-checkbox-selected-checkmark-color: var(--mat-accent-color) !important;
        --mat-minimal-pseudo-checkbox-disabled-selected-checkmark-color: rgba(
            var(--mat-text-color),
            var(--mat-disabled-opacity)
        ) !important;
    }

    .mat-warn {
        --mat-full-pseudo-checkbox-selected-icon-color: var(--mat-warn-color) !important;
        --mat-full-pseudo-checkbox-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-unselected-icon-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-full-pseudo-checkbox-disabled-selected-checkmark-color: var(--mat-background-color) !important;
        --mat-full-pseudo-checkbox-disabled-unselected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-full-pseudo-checkbox-disabled-selected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-minimal-pseudo-checkbox-selected-checkmark-color: var(--mat-warn-color) !important;
        --mat-minimal-pseudo-checkbox-disabled-selected-checkmark-color: rgba(
            var(--mat-text-color),
            var(--mat-disabled-opacity)
        ) !important;
    }

    body {
        --mdc-radio-disabled-selected-icon-opacity: var(--mat-disabled-opacity) !important;
        --mdc-radio-disabled-unselected-icon-opacity: var(--mat-disabled-opacity) !important;
        --mdc-radio-state-layer-size: 40px !important;
    }

    .mat-mdc-radio-button.mat-primary {
        --mdc-radio-disabled-selected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-disabled-unselected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-unselected-pressed-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-selected-focus-icon-color: var(--mat-primary-color) !important;
        --mdc-radio-selected-hover-icon-color: var(--mat-primary-color) !important;
        --mdc-radio-selected-icon-color: var(--mat-primary-color) !important;
        --mdc-radio-selected-pressed-icon-color: var(--mat-primary-color) !important;
        --mat-radio-ripple-color: var(--mat-text-color) !important;
        --mat-radio-checked-ripple-color: var(--mat-primary-color) !important;
        --mat-radio-disabled-label-color: rgba(var(--mat-text-color), 0.5) !important;
    }

    .mat-mdc-radio-button.mat-accent {
        --mdc-radio-disabled-selected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-disabled-unselected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-unselected-pressed-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-selected-focus-icon-color: var(--mat-accent-color) !important;
        --mdc-radio-selected-hover-icon-color: var(--mat-accent-color) !important;
        --mdc-radio-selected-icon-color: var(--mat-accent-color) !important;
        --mdc-radio-selected-pressed-icon-color: var(--mat-accent-color) !important;
        --mat-radio-ripple-color: var(--mat-text-color) !important;
        --mat-radio-checked-ripple-color: var(--mat-accent-color) !important;
        --mat-radio-disabled-label-color: rgba(var(--mat-text-color), 0.5) !important;
    }

    .mat-mdc-radio-button.mat-warn {
        --mdc-radio-disabled-selected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-disabled-unselected-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-hover-icon-color: var(--mat-text-color) !important;
        --mdc-radio-unselected-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-unselected-pressed-icon-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-radio-selected-focus-icon-color: var(--mat-warn-color) !important;
        --mdc-radio-selected-hover-icon-color: var(--mat-warn-color) !important;
        --mdc-radio-selected-icon-color: var(--mat-warn-color) !important;
        --mdc-radio-selected-pressed-icon-color: var(--mat-warn-color) !important;
        --mat-radio-ripple-color: var(--mat-text-color) !important;
        --mat-radio-checked-ripple-color: var(--mat-warn-color) !important;
        --mat-radio-disabled-label-color: rgba(var(--mat-text-color), 0.5) !important;
    }

    body {
        --mat-ripple-color: rgba(var(--mat-text-color), 0.1) !important;
    }

    body {
        /* default/primary color */
        --mat-select-panel-background-color: var(--mat-background-color) !important;
        --mat-select-enabled-trigger-text-color: var(--mat-text-color) !important;
        --mat-select-disabled-trigger-text-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-placeholder-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-select-enabled-arrow-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-select-disabled-arrow-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-focused-arrow-color: var(--mat-primary-color) !important;
        --mat-select-invalid-arrow-color: var(--mat-warn-color) !important;

        /* typography */
        --mat-select-trigger-text-font: var(--font-family) !important;
        --mat-select-trigger-text-line-height: var(--line-height-24) !important;
        --mat-select-trigger-text-size: var(--font-size-16) !important;
        --mat-select-trigger-text-tracking: 0.03125em !important;
        --mat-select-trigger-text-weight: var(--font-weight-regular) !important;
    }

    .mat-mdc-form-field.mat-accent {
        /* accent color */
        --mat-select-panel-background-color: var(--mat-background-color) !important;
        --mat-select-enabled-trigger-text-color: var(--mat-text-color) !important;
        --mat-select-disabled-trigger-text-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-placeholder-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-select-enabled-arrow-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-select-disabled-arrow-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-focused-arrow-color: var(--mat-accent-color) !important;
        --mat-select-invalid-arrow-color: var(--mat-warn-color) !important;
    }

    .mat-mdc-form-field.mat-warn {
        /* warn color */
        --mat-select-panel-background-color: var(--mat-background-color) !important;
        --mat-select-enabled-trigger-text-color: var(--mat-text-color) !important;
        --mat-select-disabled-trigger-text-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-placeholder-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-select-enabled-arrow-color: rgba(var(--mat-text-color), 0.54) !important;
        --mat-select-disabled-arrow-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mat-select-focused-arrow-color: var(--mat-warn-color) !important;
        --mat-select-invalid-arrow-color: var(--mat-warn-color) !important;
    }

    body {
        --mat-sidenav-container-divider-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-sidenav-container-background-color: var(--mat-background-color) !important;
        --mat-sidenav-container-text-color: var(--mat-text-color) !important;
        --mat-sidenav-content-background-color: var(--mat-background-color) !important;
        --mat-sidenav-content-text-color: var(--mat-text-color) !important;
        --mat-sidenav-scrim-color: rgba(var(--mat-text-color), 0.6) !important;
    }

    .mdc-switch {
        /* disabled opacity */
        --mdc-switch-disabled-handle-opacity: var(--mat-disabled-opacity) !important;
        --mdc-switch-disabled-selected-icon-opacity: var(--mat-disabled-opacity) !important;
        --mdc-switch-disabled-track-opacity: 0.12 !important;
        --mdc-switch-disabled-unselected-icon-opacity: var(--mat-disabled-opacity) !important;

        /* size */
        --mdc-switch-handle-height: 20px !important;
        --mdc-switch-handle-shape: 10px !important;
        --mdc-switch-handle-width: 20px !important;
        --mdc-switch-selected-icon-size: 18px !important;
        --mdc-switch-track-height: 14px !important;
        --mdc-switch-track-shape: 7px !important;
        --mdc-switch-track-width: 36px !important;
        --mdc-switch-unselected-icon-size: 18px !important;
        --mdc-switch-state-layer-size: 40px !important;

        /* focus/hover/active opacity */
        --mdc-switch-selected-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-switch-selected-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mdc-switch-selected-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
        --mdc-switch-unselected-focus-state-layer-opacity: var(--mat-focus-opacity) !important;
        --mdc-switch-unselected-hover-state-layer-opacity: var(--mat-hover-opacity) !important;
        --mdc-switch-unselected-pressed-state-layer-opacity: var(--mat-pressed-opacity) !important;
    }

    .mat-mdc-slide-toggle {
        /* default/primary color */
        --mdc-switch-selected-focus-state-layer-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-handle-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-hover-state-layer-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-pressed-state-layer-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-focus-handle-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-hover-handle-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-pressed-handle-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-focus-track-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-hover-track-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-pressed-track-color: var(--mat-primary-color) !important;
        --mdc-switch-selected-track-color: var(--mat-primary-color) !important;
        --mdc-switch-disabled-selected-handle-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-disabled-selected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-disabled-selected-track-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-disabled-unselected-handle-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-disabled-unselected-icon-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-disabled-unselected-track-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-switch-handle-surface-color: var(--mat-background-color) !important;
        --mdc-switch-handle-elevation-shadow: var(--mat-elevation-2) !important;
        --mdc-switch-handle-shadow-color: var(--mat-shadow-color) !important;
        --mdc-switch-disabled-handle-elevation-shadow: var(--mat-elevation-0) !important;
        --mdc-switch-selected-icon-color: var(--mat-text-color) !important;
        --mdc-switch-unselected-focus-handle-color: var(--mat-text-color) !important;
        --mdc-switch-unselected-focus-state-layer-color: rgba(var(--mat-text-color), var(--mat-focus-opacity)) !important;
        --mdc-switch-unselected-focus-track-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-switch-unselected-handle-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-switch-unselected-hover-handle-color: var(--mat-text-color) !important;
        --mdc-switch-unselected-hover-state-layer-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;
        --mdc-switch-unselected-hover-track-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-switch-unselected-icon-color: var(--mat-text-color) !important;
        --mdc-switch-unselected-pressed-handle-color: var(--mat-text-color) !important;
        --mdc-switch-unselected-pressed-state-layer-color: rgba(var(--mat-text-color), var(--mat-pressed-opacity)) !important;
        --mdc-switch-unselected-pressed-track-color: rgba(var(--mat-text-color), 0.54) !important;
        --mdc-switch-unselected-track-color: rgba(var(--mat-text-color), 0.54) !important;

        /* size */
        --mdc-switch-state-layer-size: 48px !important;

        /* typography */
        --mat-slide-toggle-label-text-font: var(--font-family) !important;
        --mat-slide-toggle-label-text-size: var(--font-size-14) !important;
        --mat-slide-toggle-label-text-tracking: 0.0178571429em !important;
        --mat-slide-toggle-label-text-line-height: var(--line-height-20) !important;
        --mat-slide-toggle-label-text-weight: var(--font-weight-regular) !important;
    }

    .mat-mdc-slide-toggle.mat-accent {
        /* accent color */
        --mdc-switch-selected-focus-state-layer-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-handle-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-hover-state-layer-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-pressed-state-layer-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-focus-handle-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-hover-handle-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-pressed-handle-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-focus-track-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-hover-track-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-pressed-track-color: var(--mat-accent-color) !important;
        --mdc-switch-selected-track-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-slide-toggle.mat-warn {
        /* warn color */
        --mdc-switch-selected-focus-state-layer-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-handle-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-hover-state-layer-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-pressed-state-layer-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-focus-handle-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-hover-handle-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-pressed-handle-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-focus-track-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-hover-track-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-pressed-track-color: var(--mat-warn-color) !important;
        --mdc-switch-selected-track-color: var(--mat-warn-color) !important;
    }

    body {
        /* size */
        --mat-slider-value-indicator-width: auto !important;
        --mat-slider-value-indicator-height: 32px !important;
        --mat-slider-value-indicator-caret-display: block !important;
        --mat-slider-value-indicator-border-radius: 4px !important;
        --mat-slider-value-indicator-padding: 0 12px !important;
        --mat-slider-value-indicator-text-transform: none !important;
        --mat-slider-value-indicator-container-transform: translateX(-50%) !important;
        --mdc-slider-active-track-height: 6px !important;
        --mdc-slider-active-track-shape: 9999px !important;
        --mdc-slider-handle-height: 20px !important;
        --mdc-slider-handle-shape: 50% !important;
        --mdc-slider-handle-width: 20px !important;
        --mdc-slider-inactive-track-height: 4px !important;
        --mdc-slider-inactive-track-shape: 9999px !important;
        --mdc-slider-with-overlap-handle-outline-width: 1px !important;
        --mdc-slider-with-tick-marks-active-container-opacity: 0.6 !important;
        --mdc-slider-with-tick-marks-container-shape: 50% !important;
        --mdc-slider-with-tick-marks-container-size: 2px !important;
        --mdc-slider-with-tick-marks-inactive-container-opacity: 0.6 !important;

        /* default/primary color */
        --mdc-slider-handle-color: var(--mat-primary-color) !important;
        --mdc-slider-focus-handle-color: var(--mat-primary-color) !important;
        --mdc-slider-hover-handle-color: var(--mat-primary-color) !important;
        --mdc-slider-active-track-color: var(--mat-primary-color) !important;
        --mdc-slider-inactive-track-color: var(--mat-primary-color) !important;
        --mdc-slider-with-tick-marks-inactive-container-color: var(--mat-primary-color) !important;
        --mdc-slider-with-tick-marks-active-container-color: var(--mat-text-color) !important;
        --mdc-slider-disabled-active-track-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-slider-disabled-handle-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-slider-disabled-inactive-track-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-slider-label-container-color: var(--mat-text-color) !important;
        --mdc-slider-label-label-text-color: var(--mat-background-color) !important;
        --mdc-slider-with-overlap-handle-outline-color: var(--mat-text-color) !important;
        --mdc-slider-with-tick-marks-disabled-container-color: rgba(var(--mat-text-color), var(--mat-disabled-opacity)) !important;
        --mdc-slider-handle-elevation: var(--mat-elevation-2) !important;
        --mat-mdc-slider-ripple-color: var(--mat-primary-color) !important;
        --mat-mdc-slider-hover-ripple-color: rgba(var(--mat-primary-color-rgb), 0.05) !important;
        --mat-mdc-slider-focus-ripple-color: rgba(var(--mat-primary-color-rgb), 0.2) !important;
        --mat-slider-value-indicator-opacity: 0.9 !important;

        /* typography */
        --mdc-slider-label-label-text-font: var(--font-family) !important;
        --mdc-slider-label-label-text-size: var(--font-size-14) !important;
        --mdc-slider-label-label-text-line-height: var(--line-height-22) !important;
        --mdc-slider-label-label-text-tracking: 0.0071428571em !important;
        --mdc-slider-label-label-text-weight: var(--font-weight-medium) !important;
    }

    .mat-mdc-slider.mat-accent {
        /* accent color */
        --mdc-slider-handle-color: var(--mat-accent-color) !important;
        --mdc-slider-focus-handle-color: var(--mat-accent-color) !important;
        --mdc-slider-hover-handle-color: var(--mat-accent-color) !important;
        --mdc-slider-active-track-color: var(--mat-accent-color) !important;
        --mdc-slider-inactive-track-color: var(--mat-accent-color) !important;
        --mdc-slider-with-tick-marks-inactive-container-color: var(--mat-accent-color) !important;
        --mdc-slider-with-tick-marks-active-container-color: var(--mat-text-color) !important;
        --mat-mdc-slider-ripple-color: var(--mat-accent-color) !important;
        --mat-mdc-slider-hover-ripple-color: rgba(var(--mat-accent-color-rgb), 0.05) !important;
        --mat-mdc-slider-focus-ripple-color: rgba(var(--mat-accent-color-rgb), 0.2) !important;
    }

    .mat-mdc-slider.mat-warn {
        /* warn color */
        --mdc-slider-handle-color: var(--mat-warn-color) !important;
        --mdc-slider-focus-handle-color: var(--mat-warn-color) !important;
        --mdc-slider-hover-handle-color: var(--mat-warn-color) !important;
        --mdc-slider-active-track-color: var(--mat-warn-color) !important;
        --mdc-slider-inactive-track-color: var(--mat-warn-color) !important;
        --mdc-slider-with-tick-marks-inactive-container-color: var(--mat-warn-color) !important;
        --mdc-slider-with-tick-marks-active-container-color: var(--mat-text-color) !important;
        --mat-mdc-slider-ripple-color: var(--mat-warn-color) !important;
        --mat-mdc-slider-hover-ripple-color: rgba(var(--mat-warn-color-rgb), 0.05) !important;
        --mat-mdc-slider-focus-ripple-color: rgba(var(--mat-warn-color-rgb), 0.2) !important;
    }

    body {
        /* border-radius */
        --mdc-snackbar-container-shape: var(--border-radius-4) !important;

        /* color */
        --mdc-snackbar-container-color: var(--mat-background-color) !important;
        --mdc-snackbar-supporting-text-color: var(--mat-text-color) !important;
        --mat-snack-bar-button-color: var(--mat-text-color) !important;

        /* typography */
        --mdc-snackbar-supporting-text-font: var(--font-family) !important;
        --mdc-snackbar-supporting-text-line-height: var(--line-height-20) !important;
        --mdc-snackbar-supporting-text-size: var(--font-size-14) !important;
        --mdc-snackbar-supporting-text-weight: var(--font-weight-regular) !important;
    }

    body {
        --mat-sort-arrow-color: rgba(var(--mat-text-color), 0.54) !important;
    }

    body {
        /* primary/default color */
        --mat-stepper-header-icon-foreground-color: var(--mat-text-color) !important;
        --mat-stepper-header-selected-state-icon-background-color: var(--mat-primary-color) !important;
        --mat-stepper-header-selected-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-done-state-icon-background-color: var(--mat-primary-color) !important;
        --mat-stepper-header-done-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-edit-state-icon-background-color: var(--mat-primary-color) !important;
        --mat-stepper-header-edit-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-container-color: var(--mat-background-color) !important;
        --mat-stepper-line-color: rgba(var(--mat-text-color), 0.12) !important;
        --mat-stepper-header-hover-state-layer-color: rgba(var(--mat-text-color), var(--mat-hover-opacity)) !important;
        --mat-stepper-header-focus-state-layer-color: rgba(var(--mat-text-color), var(--mat-focus-opacity)) !important;
        --mat-stepper-header-label-text-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-stepper-header-optional-label-text-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-stepper-header-selected-state-label-text-color: var(--mat-text-color) !important;
        --mat-stepper-header-error-state-label-text-color: var(--mat-warn-color) !important;
        --mat-stepper-header-icon-background-color: rgba(var(--mat-text-color), 0.7) !important;
        --mat-stepper-header-error-state-icon-foreground-color: var(--mat-warn-color) !important;
        --mat-stepper-header-error-state-icon-background-color: var(--mat-transparent-color) !important;

        /* size */
        --mat-stepper-header-height: 72px !important;

        /* typography */
        --mat-stepper-container-text-font: var(--font-family) !important;
        --mat-stepper-header-label-text-font: var(--font-family) !important;
        --mat-stepper-header-label-text-size: var(--font-size-14) !important;
        --mat-stepper-header-label-text-weight: var(--font-weight-regular) !important;
        --mat-stepper-header-error-state-label-text-size: var(--font-size-16) !important;
        --mat-stepper-header-selected-state-label-text-size: var(--font-size-16) !important;
        --mat-stepper-header-selected-state-label-text-weight: var(--font-weight-regular) !important;
    }

    .mat-step-header.mat-accent {
        /* accent color */
        --mat-stepper-header-icon-foreground-color: var(--mat-text-color) !important;
        --mat-stepper-header-selected-state-icon-background-color: var(--mat-accent-color) !important;
        --mat-stepper-header-selected-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-done-state-icon-background-color: var(--mat-accent-color) !important;
        --mat-stepper-header-done-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-edit-state-icon-background-color: var(--mat-accent-color) !important;
        --mat-stepper-header-edit-state-icon-foreground-color: var(--mat-background-color) !important;
    }

    .mat-step-header.mat-warn {
        /* warn color */
        --mat-stepper-header-icon-foreground-color: var(--mat-text-color) !important;
        --mat-stepper-header-selected-state-icon-background-color: var(--mat-warn-color) !important;
        --mat-stepper-header-selected-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-done-state-icon-background-color: var(--mat-warn-color) !important;
        --mat-stepper-header-done-state-icon-foreground-color: var(--mat-background-color) !important;
        --mat-stepper-header-edit-state-icon-background-color: var(--mat-warn-color) !important;
        --mat-stepper-header-edit-state-icon-foreground-color: var(--mat-background-color) !important;
    }

    body {
        /* color */
        --mat-table-background-color: var(--mat-background-color) !important;
        --mat-table-header-headline-color: var(--mat-text-color) !important;
        --mat-table-row-item-label-text-color: var(--mat-text-color) !important;
        --mat-table-row-item-outline-color: rgba(var(--mat-text-color), 0.12) !important;

        /* size */
        --mat-table-row-item-outline-width: 1px !important;
        --mat-table-header-container-height: 56px !important;
        --mat-table-footer-container-height: 52px !important;
        --mat-table-row-item-container-height: 52px !important;

        /* typography */
        --mat-table-header-headline-font: var(--font-family) !important;
        --mat-table-header-headline-line-height: var(--line-height-22) !important;
        --mat-table-header-headline-size: var(--font-size-14) !important;
        --mat-table-header-headline-weight: var(--font-weight-medium) !important;
        --mat-table-header-headline-tracking: 0.0071428571em !important;
        --mat-table-row-item-label-text-font: var(--font-family) !important;
        --mat-table-row-item-label-text-line-height: var(--line-height-20) !important;
        --mat-table-row-item-label-text-size: var(--font-size-14) !important;
        --mat-table-row-item-label-text-weight: var(--font-weight-regular) !important;
        --mat-table-row-item-label-text-tracking: 0.0178571429em !important;
        --mat-table-footer-supporting-text-font: var(--font-family) !important;
        --mat-table-footer-supporting-text-line-height: var(--line-height-20) !important;
        --mat-table-footer-supporting-text-size: var(--font-size-14) !important;
        --mat-table-footer-supporting-text-weight: var(--font-weight-regular) !important;
        --mat-table-footer-supporting-text-tracking: 0.0178571429em !important;
    }

    body {
        /* size */
        --mdc-tab-indicator-active-indicator-height: 2px !important;
        --mdc-secondary-navigation-tab-container-height: 48px !important;

        /* border-radius */
        --mdc-tab-indicator-active-indicator-shape: 0 !important;

        /* divider */
        --mat-tab-header-divider-color: var(--mat-transparent-color) !important;
        --mat-tab-header-divider-height: 0 !important;
    }

    .mat-mdc-tab-group,
    .mat-mdc-tab-nav-bar {
        /* default/primary color */
        --mdc-tab-indicator-active-indicator-color: var(--mat-primary-color) !important;
        --mat-tab-header-disabled-ripple-color: rgba(var(--mat-text-color), 0.5) !important;
        --mat-tab-header-pagination-icon-color: var(--mat-text-color) !important;
        --mat-tab-header-inactive-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-label-text-color: var(--mat-primary-color) !important;
        --mat-tab-header-active-ripple-color: var(--mat-primary-color) !important;
        --mat-tab-header-inactive-ripple-color: var(--mat-primary-color) !important;
        --mat-tab-header-inactive-focus-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-inactive-hover-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-focus-label-text-color: var(--mat-primary-color) !important;
        --mat-tab-header-active-hover-label-text-color: var(--mat-primary-color) !important;
        --mat-tab-header-active-focus-indicator-color: var(--mat-primary-color) !important;
        --mat-tab-header-active-hover-indicator-color: var(--mat-primary-color) !important;
    }

    .mat-mdc-tab-group.mat-accent,
    .mat-mdc-tab-nav-bar.mat-accent {
        /* accent color */
        --mdc-tab-indicator-active-indicator-color: var(--mat-accent-color) !important;
        --mat-tab-header-disabled-ripple-color: rgba(var(--mat-text-color), 0.5) !important;
        --mat-tab-header-pagination-icon-color: var(--mat-text-color) !important;
        --mat-tab-header-inactive-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-label-text-color: var(--mat-accent-color) !important;
        --mat-tab-header-active-ripple-color: var(--mat-accent-color) !important;
        --mat-tab-header-inactive-ripple-color: var(--mat-accent-color) !important;
        --mat-tab-header-inactive-focus-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-inactive-hover-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-focus-label-text-color: var(--mat-accent-color) !important;
        --mat-tab-header-active-hover-label-text-color: var(--mat-accent-color) !important;
        --mat-tab-header-active-focus-indicator-color: var(--mat-accent-color) !important;
        --mat-tab-header-active-hover-indicator-color: var(--mat-accent-color) !important;
    }

    .mat-mdc-tab-group.mat-warn,
    .mat-mdc-tab-nav-bar.mat-warn {
        /* warn color */
        --mdc-tab-indicator-active-indicator-color: var(--mat-warn-color) !important;
        --mat-tab-header-disabled-ripple-color: rgba(var(--mat-text-color), 0.5) !important;
        --mat-tab-header-pagination-icon-color: var(--mat-text-color) !important;
        --mat-tab-header-inactive-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-label-text-color: var(--mat-warn-color) !important;
        --mat-tab-header-active-ripple-color: var(--mat-warn-color) !important;
        --mat-tab-header-inactive-ripple-color: var(--mat-warn-color) !important;
        --mat-tab-header-inactive-focus-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-inactive-hover-label-text-color: rgba(var(--mat-text-color), 0.6) !important;
        --mat-tab-header-active-focus-label-text-color: var(--mat-warn-color) !important;
        --mat-tab-header-active-hover-label-text-color: var(--mat-warn-color) !important;
        --mat-tab-header-active-focus-indicator-color: var(--mat-warn-color) !important;
        --mat-tab-header-active-hover-indicator-color: var(--mat-warn-color) !important;
    }

    .mat-mdc-tab-group.mat-background-primary,
    .mat-mdc-tab-nav-bar.mat-background-primary {
        --mat-tab-header-with-background-background-color: var(--mat-primary-color) !important;
        --mat-tab-header-with-background-foreground-color: var(--mat-background-color) !important;
    }

    .mat-mdc-tab-group.mat-background-accent,
    .mat-mdc-tab-nav-bar.mat-background-accent {
        --mat-tab-header-with-background-background-color: var(--mat-accent-color) !important;
        --mat-tab-header-with-background-foreground-color: var(--mat-background-color) !important;
    }

    .mat-mdc-tab-group.mat-background-warn,
    .mat-mdc-tab-nav-bar.mat-background-warn {
        --mat-tab-header-with-background-background-color: var(--mat-warn-color) !important;
        --mat-tab-header-with-background-foreground-color: var(--mat-background-color) !important;
    }

    body {
        /* toolbar */
        --mat-toolbar-container-background-color: var(--mat-background-color) !important;
        --mat-toolbar-container-text-color: var(--mat-text-color) !important;

        /* typography */
        --mat-toolbar-title-text-font: var(--font-family) !important;
        --mat-toolbar-title-text-line-height: var(--line-height-32) !important;
        --mat-toolbar-title-text-size: var(--font-size-20) !important;
        --mat-toolbar-title-text-tracking: 0.0125em !important;
        --mat-toolbar-title-text-weight: var(--font-weight-medium) !important;
    }

    .mat-mdc-tab-header {
        /* size */
        --mdc-secondary-navigation-tab-container-height: 48px !important;

        /* typography */
        --mat-tab-header-label-text-font: var(--font-family) !important;
        --mat-tab-header-label-text-size: var(--font-size-14) !important;
        --mat-tab-header-label-text-tracking: 0.0892857143em !important;
        --mat-tab-header-label-text-line-height: 36px !important;
        --mat-tab-header-label-text-weight: var(--font-weight-medium) !important;
    }

    body {
        /* tooltip */
        --mdc-plain-tooltip-container-color: var(--mat-background-color) !important;
        --mdc-plain-tooltip-supporting-text-color: var(--mat-text-color) !important;

        /* typography */
        --mdc-plain-tooltip-supporting-text-font: var(--font-family) !important;
        --mdc-plain-tooltip-supporting-text-size: var(--font-size-10) !important;
        --mdc-plain-tooltip-supporting-text-weight: var(--font-weight-medium) !important;
        --mdc-plain-tooltip-supporting-text-tracking: 0 !important;
        --mdc-plain-tooltip-supporting-text-line-height: var(--line-height-16) !important;

        /* size */
        --mat-toolbar-standard-height: 64px !important;
        --mat-toolbar-mobile-height: 56px !important;
    }

    .mat-toolbar.mat-primary {
        /* primary color */
        --mat-toolbar-container-background-color: var(--mat-primary-color) !important;
        --mat-toolbar-container-text-color: var(--mat-background-color) !important;
    }

    .mat-toolbar.mat-accent {
        /* accent color */
        --mat-toolbar-container-background-color: var(--mat-accent-color) !important;
        --mat-toolbar-container-text-color: var(--mat-background-color) !important;
    }

    .mat-toolbar.mat-warn {
        /* warn color */
        --mat-toolbar-container-background-color: var(--mat-warn-color) !important;
        --mat-toolbar-container-text-color: var(--mat-background-color) !important;
    }

    body {
        /* border-radius */
        --mdc-plain-tooltip-container-shape: var(--border-radius-4) !important;

        /* color */
        --mdc-plain-tooltip-container-color: var(--mat-background-color) !important;
        --mdc-plain-tooltip-supporting-text-color: var(--mat-text-color) !important;

        /* typography */
        --mdc-plain-tooltip-supporting-text-line-height: var(--line-height-16) !important;
        --mdc-plain-tooltip-supporting-text-font: var(--font-family) !important;
        --mdc-plain-tooltip-supporting-text-size: var(--font-size-12) !important;
        --mdc-plain-tooltip-supporting-text-weight: var(--font-weight-regular) !important;
        --mdc-plain-tooltip-supporting-text-tracking: 0.0333333333em !important;
    }

    body {
        /* tree */
        --mat-tree-container-background-color: var(--mat-background-color) !important;
        --mat-tree-node-text-color: var(--mat-text-color) !important;

        /* size */
        --mat-tree-node-min-height: 48px !important;

        /* typography */
        --mat-tree-node-text-font: var(--font-family) !important;
        --mat-tree-node-text-size: var(--font-size-14) !important;
        --mat-tree-node-text-weight: var(--font-weight-regular) !important;
    }
`;