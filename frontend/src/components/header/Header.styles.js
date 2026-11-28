import styled from "styled-components";

export const Header = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: var(--space-xs) 0;
`;

export const Brand = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-sm);

    svg {
        color: var(--color-primary);
    }
`;

export const AppTitle = styled.h1`
    font-size: var(--font-size-lg);
    font-weight: 700;
    line-height: var(--line-height-tight);
`;

export const SettingsButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;
    border-radius: var(--radius-sm);

    transition: background-color 0.2s;

    &:hover {
        background-color: var(--color-surface);
    }
`;