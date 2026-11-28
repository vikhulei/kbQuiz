import styled from "styled-components";

export const CategoryWrapper = styled.div`
    position: relative;
    display: flex;
    align-items: center;

    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 10px;
`;

export const CategoryIcon = styled.div`
    position: absolute;
    left: 16px;

    display: flex;
    align-items: center;

    color: var(--color-primary);
    pointer-events: none;
`;

export const CategorySelect = styled.select`
    width: 100%;
    min-height: 54px;
    padding: 14px 16px 14px 48px;

    background-color: transparent;
    color: var(--color-text);

    border: none;
    border-radius: 10px;

    font-size: 16px;
    font-weight: 500;

    cursor: pointer;
    color-scheme: dark;

    option {
        background-color: var(--color-surface);
        color: var(--color-text);
    }
`;
