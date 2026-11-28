import styled from "styled-components";

export const Card = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;

    padding: 24px 20px;

    background-color: var(--color-card);
    border-radius: 16px;

    text-align: center;
`;

export const ResultsHeader = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    svg {
        color: var(--color-primary);
    }
`;

export const ResultsTitle = styled.h2`
    font-size: 26px;
    font-weight: 700;
`;

export const ResultsDescription = styled.p`
    font-size: 14px;
    color: var(--color-text-secondary);
`;

export const AccuracyCircle = styled.div`
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    width: 160px;
    height: 160px;

    border-radius: 50%;

    background: conic-gradient(
        var(--color-primary) ${({ $accuracy }) => $accuracy}%,
        var(--color-border) 0
    );
`;

export const AccuracyContent = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    width: 140px;
    height: 140px;

    background-color: var(--color-card);
    border-radius: 50%;
`;

export const AccuracyValue = styled.span`
    font-size: 36px;
    font-weight: 700;
    line-height: 1.2;
`;

export const StatsGroup = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;

    width: 100%;
`;

export const StatCard = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    padding: 16px;

    background-color: var(--color-surface);
    border-radius: 12px;

    color: ${({ $correct }) =>
        $correct
            ? "var(--color-success)"
            : "var(--color-error)"};
`;

export const StatValue = styled.span`
    font-size: 28px;
    font-weight: 700;
    line-height: 1.2;
`;

export const StatLabel = styled.span`
    font-size: 14px;
    color: var(--color-text-secondary);
`;

export const ResultsMessage = styled.p`
    font-size: 15px;
    line-height: 1.6;
    color: var(--color-text-secondary);
`;