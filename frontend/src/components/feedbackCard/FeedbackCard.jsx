import {
    LuCircleCheck,
    LuCircleX,
    LuRefreshCw
} from "react-icons/lu";

import {
    Card,
    FeedbackHeading,
    CorrectAnswer,
    Explanation,
    ReviewNotice
} from "./FeedbackCard.styles";

function FeedbackCard({
    isCorrect,
    correctAnswer,
    explanation,
    addedToReview = false,
    isReviewMode = false
}) {

    if (isCorrect == null) return null;

    return (
        <Card aria-live="polite">

            <FeedbackHeading $correct={isCorrect}>
                {isCorrect ? (
                    <LuCircleCheck size={24} />
                ) : (
                    <LuCircleX size={24} />
                )}

                {isCorrect ? "Correct!" : "Incorrect"}
            </FeedbackHeading>

            {!isCorrect && correctAnswer && (
                <CorrectAnswer>
                    Correct answer: <strong>{correctAnswer}</strong>
                </CorrectAnswer>
            )}

            {explanation && (
                <Explanation>
                    {explanation}
                </Explanation>
            )}

            {!isCorrect && addedToReview && (
                <ReviewNotice>
                    <LuRefreshCw size={16} />
                    {isReviewMode
                        ? "Remains in review queue"
                        : "Added to review queue"}
                </ReviewNotice>
            )}

        </Card>
    );
}

export default FeedbackCard;