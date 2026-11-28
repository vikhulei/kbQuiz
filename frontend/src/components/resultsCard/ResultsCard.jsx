import {
    LuTrophy,
    LuCircleCheck,
    LuCircleX,
    LuLayers
} from "react-icons/lu";

import {
    Card,
    ResultsHeader,
    ResultsTitle,
    ResultsDescription,
    AccuracyCircle,
    AccuracyContent,
    AccuracyValue,
    StatsGroup,
    StatCard,
    StatValue,
    StatLabel,
    ResultsMessage,
    ReviewSummary,
    ReviewDetails,
    ReviewTitle,
    ReviewDescription,
    ReviewCount,
    ReviewSuccess,
    OriginalResults,
    OriginalResultsTitle,
    OriginalResultsRow,
    OriginalResultsValue
} from "./ResultsCard.styles";

const ResultsCard = ({
    totalQuestions,
    correctCount,
    incorrectCount,
    accuracy,
    reviewCount = 0,
    isReviewMode = false,
    originalResults = null
}) => {

    const getResultsMessage = () => {

        if (isReviewMode) {

            if (reviewCount === 0) {
                return "Well done! You've successfully cleared your review queue.";
            }

            return "Keep practising the remaining questions until you get them right.";
        }

        if (accuracy === 100) {
            return "Excellent! You've answered every question correctly.";
        }

        if (accuracy >= 80) {
            return "Great work! You're doing really well.";
        }

        if (accuracy >= 60) {
            return "Good work! Keep practising to improve your knowledge.";
        }

        return "Keep practising! Every attempt is an opportunity to learn.";
    };

    return (
        <Card>

            <ResultsHeader>
                <LuTrophy size={44} />

                <ResultsTitle>
                    {isReviewMode
                        ? "Review Complete!"
                        : "Quiz Complete!"}
                </ResultsTitle>

                <ResultsDescription>
                    {isReviewMode
                        ? `You've reviewed ${totalQuestions} ${totalQuestions === 1 ? "question" : "questions"
                        }.`
                        : `You've answered all ${totalQuestions} questions.`}
                </ResultsDescription>
            </ResultsHeader>

            <AccuracyCircle $accuracy={accuracy}>
                <AccuracyContent>
                    <AccuracyValue>
                        {accuracy}%
                    </AccuracyValue>

                    <StatLabel>
                        {isReviewMode ? "Review Accuracy" : "Accuracy"}
                    </StatLabel>
                </AccuracyContent>
            </AccuracyCircle>

            <StatsGroup>

                <StatCard $correct={true}>
                    <LuCircleCheck size={24} />
                    <StatValue>{correctCount}</StatValue>
                    <StatLabel>Correct</StatLabel>
                </StatCard>

                <StatCard $correct={false}>
                    <LuCircleX size={24} />
                    <StatValue>{incorrectCount}</StatValue>
                    <StatLabel>Incorrect</StatLabel>
                </StatCard>

            </StatsGroup>

            <ResultsMessage>
                {getResultsMessage()}
            </ResultsMessage>

            {reviewCount > 0 && (
                <ReviewSummary>
                    <LuLayers size={24} />
                    <ReviewDetails>
                        <ReviewTitle>
                            Review Queue
                        </ReviewTitle>
                        <ReviewDescription>
                            {reviewCount === 1
                                ? "1 question requires review"
                                : `${reviewCount} questions require review`}
                        </ReviewDescription>
                    </ReviewDetails>
                    <ReviewCount>
                        {reviewCount}
                    </ReviewCount>
                </ReviewSummary>
            )}

            {isReviewMode && reviewCount === 0 && (
                <ReviewSuccess>

                    <LuCircleCheck size={24} />

                    All review questions answered correctly!

                </ReviewSuccess>
            )}

            {isReviewMode && originalResults && (
    <OriginalResults>

        <OriginalResultsTitle>
            Original Quiz Results
        </OriginalResultsTitle>

        <OriginalResultsRow>
            <span>Total Questions</span>
            <OriginalResultsValue>
                {originalResults.totalQuestions}
            </OriginalResultsValue>
        </OriginalResultsRow>

        <OriginalResultsRow>
            <span>Correct Answers</span>
            <OriginalResultsValue>
                {originalResults.correctCount}
            </OriginalResultsValue>
        </OriginalResultsRow>

        <OriginalResultsRow>
            <span>Incorrect Answers</span>
            <OriginalResultsValue>
                {originalResults.incorrectCount}
            </OriginalResultsValue>
        </OriginalResultsRow>

        <OriginalResultsRow>
            <span>Accuracy</span>
            <OriginalResultsValue>
                {originalResults.accuracy}%
            </OriginalResultsValue>
        </OriginalResultsRow>

    </OriginalResults>
)}

        </Card>
    );
};

export default ResultsCard;