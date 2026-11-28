import styled from "styled-components";

export const QuizContainer = styled.main`
    width: 100%;
    max-width: var(--app-width);
    min-height: 100dvh;

    margin: 0 auto;
    padding: var(--app-padding);

    display: flex;
    flex-direction: column;
    gap: var(--section-gap);

    background-color: var(--color-app);
    @media (max-width: 360px) {
        padding: var(--space-md);
        gap: var(--space-sm);
    }
`;