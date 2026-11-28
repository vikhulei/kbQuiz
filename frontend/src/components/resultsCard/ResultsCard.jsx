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
    ReviewCount
} from "./ResultsCard.styles";

const ResultsCard = ({
    totalQuestions,
    correctCount,
    incorrectCount,
    accuracy,
    reviewCount = 0
}) => {

    const getResultsMessage = () => {

        if (accuracy === 100) {
            return "Excellent! You've mastered this set of questions.";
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
                    Quiz Complete!
                </ResultsTitle>

                <ResultsDescription>
                    You've answered all {totalQuestions} questions.
                </ResultsDescription>
            </ResultsHeader>

            <AccuracyCircle $accuracy={accuracy}>
                <AccuracyContent>
                    <AccuracyValue>
                        {accuracy}%
                    </AccuracyValue>

                    <StatLabel>Accuracy</StatLabel>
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

        </Card>
    );
};

export default ResultsCard;