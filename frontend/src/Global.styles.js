import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`

    :root {
        /* Backgrounds */
        --color-page: #0D161C;
        --color-app: #14212A;
        --color-card: #1E303A;
        --color-surface: #263B46;

        /* Text */
        --color-text: #F5F8FA;
        --color-text-secondary: #A6BAC5;

        /* Accents */
        --color-primary: #22DDE5;
        --color-success: #64D879;
        --color-error: #FF7777;

        /* Borders */
        --color-border: #405762;

        /* Typography */
        --font-family: "Inter", Arial, sans-serif;

        /* Layout */
        --app-width: 430px;

/* Typography */

--font-size-xs: 12px;
--font-size-sm: 13px;
--font-size-base: 14px;
--font-size-md: 16px;
--font-size-lg: 19px;
--font-size-xl: 22px;
--font-size-2xl: 28px;

/* Line Heights */

--line-height-tight: 1.2;
--line-height-normal: 1.35;
--line-height-relaxed: 1.5;

/* Spacing */

--space-xs: 4px;
--space-sm: 8px;
--space-md: 12px;
--space-lg: 16px;
--space-xl: 20px;
--space-2xl: 24px;

/* Component Dimensions */

--app-padding: 16px;
--section-gap: 10px;

--card-padding: 16px;
--card-gap: 12px;

--button-height: 46px;
--option-height: 46px;
--option-gap: 8px;

/* Border Radius */

--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 14px;
--radius-xl: 16px;

:root {

    /* Colours */

    --color-page: #0D161C;
    --color-app: #14212A;
    --color-card: #1E303A;
    --color-surface: #263B46;
    --color-text: #F5F8FA;
    --color-text-secondary: #A6BAC5;
    --color-primary: #22DDE5;
    --color-success: #64D879;
    --color-error: #FF7777;
    --color-border: #405762;


    /* Typography */

    --font-family: "Inter", Arial, sans-serif;

    --font-size-xs: 12px;
    --font-size-sm: 13px;
    --font-size-base: 14px;
    --font-size-md: 16px;
    --font-size-lg: 19px;
    --font-size-xl: 22px;
    --font-size-2xl: 28px;


    /* Line Heights */

    --line-height-tight: 1.2;
    --line-height-normal: 1.35;
    --line-height-relaxed: 1.5;


    /* Spacing */

    --space-xs: 4px;
    --space-sm: 8px;
    --space-md: 12px;
    --space-lg: 16px;
    --space-xl: 20px;
    --space-2xl: 24px;


    /* Component Dimensions */

    --app-width: 430px;
    --app-padding: 16px;
    --section-gap: 10px;

    --card-padding: 16px;
    --card-gap: 12px;

    --button-height: 46px;
    --option-height: 46px;
    --option-gap: 8px;


    /* Border Radius */

    --radius-sm: 6px;
    --radius-md: 10px;
    --radius-lg: 14px;
    --radius-xl: 16px;
}

    }

    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body, h1, h2, h3, h4, h5, h6, p, ul, ol {
        margin: 0;
    }

    ul, ol {
        padding: 0;
        list-style: none;
    }

    html, body, #root {
        min-height: 100%;
    }

    body {
        background-color: var(--color-page);
        color: var(--color-text);
        font-family: var(--font-family);
        font-size: 16px;
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
    }

    button, input, textarea, select {
        font: inherit;
        color: inherit;
    }

    button {
        cursor: pointer;
        border: none;
        background: none;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    img, svg {
        display: block;
        max-width: 100%;
    }

    :focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 3px;
    }
`;

export default GlobalStyles;