import styled from "styled-components";

export const QuizContainer = styled.main`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    max-width: var(--app-width);
    // min-height: 100dvh;

    margin: 0 auto;
    padding: var(--app-padding);

    display: flex;
    flex-direction: column;
    gap: var(--section-gap);

    background-color: var(--color-app);
    @media (max-width: 360px) {
        top: 0px;
        left: 0px;
        transform: translate(0%, 0%);    
        padding: var(--space-md);
        gap: var(--space-sm);
    }
`;