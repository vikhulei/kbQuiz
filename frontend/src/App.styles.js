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





// export const ProgressSection = styled.section`
//     display: flex;
//     flex-direction: column;
//     gap: 12px;
// `;

// export const ProgressRow = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
// `;

// export const QuestionCounter = styled.span`
//     font-size: 16px;
//     font-weight: 600;
// `;

// export const ShuffleButton = styled.button`
//     display: flex;
//     align-items: center;
//     gap: 6px;
//     padding: 4px 0;

//     color: var(--color-primary);
//     font-size: 14px;
// `;

// export const ScoreGroup = styled.div`
//     display: flex;
//     align-items: center;
//     gap: 16px;
// `;

// export const ScoreItem = styled.span`
//     display: flex;
//     align-items: center;
//     gap: 6px;

//     font-size: 14px;
//     font-weight: 500;

//     color: ${({ $correct }) =>
//         $correct
//             ? "var(--color-success)"
//             : "var(--color-error)"};
// `;

// export const ProgressPercentage = styled.span`
//     font-size: 14px;
//     color: var(--color-text-secondary);
// `;

// export const ProgressTrack = styled.div`
//     width: 100%;
//     height: 8px;

//     background-color: var(--color-surface);
//     border-radius: 10px;
//     overflow: hidden;
// `;

// export const ProgressFill = styled.div`
//     width: ${({ $progress }) => $progress}%;
//     height: 100%;

//     background-color: var(--color-primary);
//     border-radius: 10px;

//     transition: width 0.3s ease;
// `;

