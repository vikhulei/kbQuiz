import styled from "styled-components";

export const QuizContainer = styled.main`
    width: 100%;
    max-width: var(--app-width);
    min-height: 100dvh;
    margin: 0 auto;
    padding: 20px;

    background-color: var(--color-app);

    display: flex;
    flex-direction: column;
    gap: 16px;
`;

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

export const ProgressSection = styled.section`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const ProgressRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const QuestionCounter = styled.span`
    font-size: 16px;
    font-weight: 600;
`;

export const ShuffleButton = styled.button`
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 0;

    color: var(--color-primary);
    font-size: 14px;
`;

export const ScoreGroup = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
`;

export const ScoreItem = styled.span`
    display: flex;
    align-items: center;
    gap: 6px;

    font-size: 14px;
    font-weight: 500;

    color: ${({ $correct }) =>
        $correct
            ? "var(--color-success)"
            : "var(--color-error)"};
`;

export const ProgressPercentage = styled.span`
    font-size: 14px;
    color: var(--color-text-secondary);
`;

export const ProgressTrack = styled.div`
    width: 100%;
    height: 8px;

    background-color: var(--color-surface);
    border-radius: 10px;
    overflow: hidden;
`;

export const ProgressFill = styled.div`
    width: ${({ $progress }) => $progress}%;
    height: 100%;

    background-color: var(--color-primary);
    border-radius: 10px;

    transition: width 0.3s ease;
`;

