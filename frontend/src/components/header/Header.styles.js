import styled from "styled-components";

export const Header = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px;
`;

export const Brand = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    svg {
        color: var(--color-primary);
    }
`;

export const AppTitle = styled.h1`
    font-size: 24px;
    font-weight: 700;
    line-height: 1.2;
`;

export const SettingsButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;

    width: 44px;
    height: 44px;
    border-radius: 8px;

    transition: background-color 0.2s;

    &:hover {
        background-color: var(--color-surface);
    }
`;