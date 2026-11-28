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
    font-size: 22px;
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

    width: 140px;
    height: 140px;

    border-radius: 50%;

    background: conic-gradient(
        var(--color-primary) ${({ $accuracy }) => $accuracy}%,
        var(--color-border) 0
    );
`;

export const AccuracyContent = styled.div`
    position: absolute;
    inset: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    // width: 140px;
    // height: 140px;

    background-color: var(--color-card);
    border-radius: 50%;
`;

export const AccuracyValue = styled.span`
    font-size: 28px;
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

export const ReviewSummary = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    width: 100%;
    padding: 16px;

    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 10px;

    text-align: left;

    svg {
        color: var(--color-primary);
        flex-shrink: 0;
    }
`;

export const ReviewDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
`;

export const ReviewTitle = styled.span`
    font-size: 15px;
    font-weight: 600;
`;

export const ReviewDescription = styled.span`
    font-size: 13px;
    color: var(--color-text-secondary);
`;

export const ReviewCount = styled.span`
    font-size: 24px;
    font-weight: 700;
    color: var(--color-primary);
`;

export const ReviewSuccess = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    width: 100%;
    padding: 16px;

    background-color: #203D32;
    border: 1px solid var(--color-success);
    border-radius: 10px;

    color: var(--color-success);

    font-size: 14px;
    font-weight: 500;
    text-align: left;

    svg {
        flex-shrink: 0;
    }
`;

export const OriginalResults = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;

    width: 100%;
    padding-top: 20px;

    border-top: 1px solid var(--color-border);
`;

export const OriginalResultsTitle = styled.h3`
    font-size: 15px;
    font-weight: 600;
    color: var(--color-text-secondary);
`;

export const OriginalResultsRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    font-size: 14px;
`;

export const OriginalResultsValue = styled.span`
    font-weight: 600;
`;