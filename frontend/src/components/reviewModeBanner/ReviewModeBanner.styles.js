import styled from "styled-components";

export const Banner = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    width: 100%;
    padding: 14px 16px;

    background-color: var(--color-surface);
    border: 1px solid var(--color-primary);
    border-radius: 10px;

    svg {
        color: var(--color-primary);
        flex-shrink: 0;
    }
`;

export const BannerContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

export const BannerTitle = styled.span`
    font-size: 16px;
    font-weight: 600;
    color: var(--color-primary);
`;

export const BannerDescription = styled.span`
    font-size: 13px;
    color: var(--color-text-secondary);
`;