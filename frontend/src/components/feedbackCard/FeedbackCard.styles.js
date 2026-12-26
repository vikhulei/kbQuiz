import styled from "styled-components";

export const Card = styled.section`
    display: flex;
    flex-direction: column;
    gap: 12px;

    padding: 20px;

    background-color: var(--color-card);
    border-radius: 16px;
`;

export const FeedbackHeading = styled.h3`
    display: flex;
    align-items: center;
    gap: 10px;

    font-size: 18px;
    font-weight: 600;

    color: ${({ $correct }) =>
        $correct
            ? "var(--color-success)"
            : "var(--color-error)"};
`;

export const CorrectAnswer = styled.p`
    font-size: 15px;
    color: var(--color-text);
    white-space: pre-line;
    strong {
        color: var(--color-success);
    }
`;

export const Explanation = styled.p`
    font-size: 15px;
    line-height: 1.6;
    color: var(--color-text-secondary);
    white-space: pre-line;
`;

export const ReviewNotice = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;

    padding-top: 12px;
    border-top: 1px solid var(--color-border);

    font-size: 13px;
    color: var(--color-primary);

    svg {
        flex-shrink: 0;
    }
`;