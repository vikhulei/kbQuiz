import {
    LuShuffle,
    LuListOrdered,
    LuCircleCheck,
    LuCircleX,
    LuRefreshCw
} from "react-icons/lu";

import {
    ProgressSectionWrapper,
    ProgressRow,
    QuestionCounter,
    ShuffleButton,
    ScoreGroup,
    ScoreItem,
    ProgressPercentage,
    ProgressTrack,
    ProgressFill,
    ReviewIndicator
} from "./ProgressSection.styles";

const ProgressSection = ({
    currentIndex,
    totalQuestions,
    correctCount,
    incorrectCount,
    progress,
    isShuffled,
    onShuffleToggle,
    isReviewMode = false
}) => {

    return (
        <ProgressSectionWrapper>

            <ProgressRow>

                <QuestionCounter>
                    Question {totalQuestions > 0
                        ? currentIndex + 1
                        : 0} of {totalQuestions}
                </QuestionCounter>

                {isReviewMode ? (
                    <ReviewIndicator>
                        <LuRefreshCw size={16} />
                        Review Session
                    </ReviewIndicator>
                ) : (
                    <ShuffleButton
                        onClick={onShuffleToggle}
                        aria-pressed={isShuffled}
                    >
                        {isShuffled ? (
                            <>
                                <LuShuffle size={16} />
                                Shuffled
                            </>
                        ) : (
                            <>
                                <LuListOrdered size={16} />
                                Sequential
                            </>
                        )}
                    </ShuffleButton>
                )}

            </ProgressRow>

            <ProgressRow>

                <ScoreGroup>

                    <ScoreItem $correct={true}>
                        <LuCircleCheck size={18} />
                        {correctCount} Correct
                    </ScoreItem>

                    <ScoreItem $correct={false}>
                        <LuCircleX size={18} />
                        {incorrectCount} Incorrect
                    </ScoreItem>

                </ScoreGroup>

                <ProgressPercentage>
                    {progress}%
                </ProgressPercentage>

            </ProgressRow>

            <ProgressTrack
                role="progressbar"
                aria-label="Quiz progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
            >
                <ProgressFill $progress={progress} />
            </ProgressTrack>

        </ProgressSectionWrapper>
    );
};

export default ProgressSection;