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