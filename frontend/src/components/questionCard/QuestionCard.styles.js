import styled from "styled-components";

export const Card = styled.section`
    display: flex;
    flex-direction: column;
    gap: 5px;

    padding: 10px;
    background-color: var(--color-card);
    border-radius: 16px;
`;

export const QuestionCategory = styled.span`
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--color-text-secondary);
`;

export const QuestionText = styled.h2`
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;
    white-space: pre-line;
`;

export const OptionsGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const AnswerOption = styled.button`
    display: flex;
    align-items: center;
    gap: 12px;

    width: 100%;
    min-height: 46px;
    padding: 4px 16px;

    text-align: left;
    font-size: 14px;
    font-weight: 500;

    border-radius: 10px;
    border: 1px solid;

    background-color: ${({ $status }) => {
        switch ($status) {
            case "correct": return "#203D32";
            case "incorrect": return "#422E35";
            case "selected": return "#1D4149";
            default: return "var(--color-surface)";
        }
    }};

    border-color: ${({ $status }) => {
        switch ($status) {
            case "correct": return "var(--color-success)";
            case "incorrect": return "var(--color-error)";
            case "selected": return "var(--color-primary)";
            default: return "var(--color-border)";
        }
    }};

    color: ${({ $status }) => {
        switch ($status) {
            case "correct": return "var(--color-success)";
            case "incorrect": return "var(--color-error)";
            case "selected": return "var(--color-primary)";
            default: return "var(--color-text)";
        }
    }};

    svg {
        flex-shrink: 0;
    }

    transition: all 0.2s ease;

    &:hover:not(:disabled) {
        border-color: var(--color-primary);
    }

    &:disabled {
        cursor: default;
    }
`;

export const AnswerInput = styled.input`
    width: 100%;
    min-height: 56px;
    padding: 14px 16px;

    background-color: var(--color-surface);
    color: var(--color-text);

    border: 1px solid var(--color-border);
    border-radius: 10px;

    font-size: 16px;

    &::placeholder {
        color: var(--color-text-secondary);
    }

    &:focus {
        outline: none;
        border-color: var(--color-primary);
    }
    &:disabled {
        opacity: 0.7;
        cursor: default;
    }
`;

export const QuestionHint = styled.p`
    font-size: 14px;
    line-height: 1.5;
    color: var(--color-text-secondary);
`;

export const QuestionButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    width: 100%;
    min-height: 48px;
    padding: 12px 16px;

    border: 1px solid var(--color-primary);
    border-radius: 10px;

    color: var(--color-primary);
    font-size: 16px;
    font-weight: 600;

    transition: background-color 0.2s;
    &:hover:not(:disabled) {
        background-color: var(--color-surface);
    }
    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
`;

export const RevealedAnswer = styled.div`
    padding: 16px;

    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 10px;

    font-size: 16px;
    line-height: 1.6;
    white-space: pre-line;
`;

export const AssessmentGroup = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
`;

export const AssessmentButton = styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;

    min-height: 76px;
    padding: 12px 8px;

    border: 1px solid currentColor;
    border-radius: 10px;

    font-size: 14px;
    font-weight: 600;

    color: ${({ $correct }) =>
        $correct
            ? "var(--color-success)"
            : "var(--color-error)"};

    background-color: ${({ $selected, $correct }) =>
        $selected
            ? ($correct ? "#203D32" : "#422E35")
            : "transparent"};

    transition: background-color 0.2s;

    &:hover:not(:disabled) {
        background-color: var(--color-surface);
    }

    &:disabled {
        cursor: default;
    }
`;