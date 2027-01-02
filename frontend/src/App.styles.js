import styled from "styled-components";

export const QuizContainer = styled.main`
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: var(--app-width);
    min-height: 90vh;

    margin: 0px auto;
    padding: var(--app-padding);

    display: flex;
    flex-direction: column;
    gap: 5px;

    background-color: var(--color-app);
    @media (max-width: 800px) {
        top: 0px;
        left: 0px;
        transform: translate(0%, 0%);    
        padding: var(--space-md);
        gap: var(--space-sm);
    }
`;