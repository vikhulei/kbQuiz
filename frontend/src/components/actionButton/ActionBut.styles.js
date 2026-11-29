import styled from "styled-components";

export const Button = styled.button`
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    width: 100%;
    min-height: 44px;
    padding: 1px 16px;

    border: 1px solid var(--color-primary);
    border-radius: 10px;

    background-color: ${({ $variant }) =>
        $variant === "secondary"
            ? "transparent"
            : "var(--color-primary)"};

    color: ${({ $variant }) =>
        $variant === "secondary"
            ? "var(--color-primary)"
            : "var(--color-page)"};

    font-size: 16px;
    font-weight: 600;

    cursor: pointer;
    transition: opacity 0.2s;

    &:hover:not(:disabled) {
        opacity: 0.85;
    }

    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
`;