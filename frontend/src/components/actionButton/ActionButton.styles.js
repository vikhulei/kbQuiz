import styled from "styled-components";

export const Button = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    width: 100%;
    min-height: 56px;
    padding: 16px;

    background-color: var(--color-primary);
    color: var(--color-page);

    border-radius: 12px;

    font-size: 16px;
    font-weight: 700;

    transition: background-color 0.2s, opacity 0.2s;

    &:hover:not(:disabled) {
        background-color: #50E5EB;
    }

    &:active:not(:disabled) {
        transform: scale(0.98);
    }

    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
`;