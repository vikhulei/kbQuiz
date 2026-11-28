import { useState } from "react";

import {
    LuCircle,
    LuCircleCheck,
    LuCircleX,
    LuEye,
    LuCheck
} from "react-icons/lu";

import {
    Card,
    QuestionCategory,
    QuestionText,
    OptionsGroup,
    AnswerOption,
    AnswerInput,
    QuestionHint,
    QuestionButton,
    RevealedAnswer
} from "./QuestionCard.styles";


const QuestionCard = ({
    question,
    selectedAnswer,
    isAnswered,
    onAnswerSelect,
    writtenAnswer,
    onWrittenAnswerChange,
    onWrittenSubmit
}) => {

    const [revealed, setRevealed] = useState(false);

    if (!question) return null;

    const getOptionStatus = (option) => {
        if (!isAnswered) return "default";
        if (option === question.answer) {
            return "correct";
        }
        if (option === selectedAnswer) {
            return "incorrect";
        }
        return "default";
    };

    return (
        <Card>
            <QuestionCategory>
                {question.category}
            </QuestionCategory>
            <QuestionText>
                {question.question}
            </QuestionText>

            {/* Multiple Choice / True or False */}
            {(question.type === "multiple-choice" ||
                question.type === "true-false") && (
                    <OptionsGroup>
                        {question.options.map((option) => {
                            const status = getOptionStatus(option);
                            return (
                                <AnswerOption
                                    key={option}
                                    type="button"
                                    $status={status}
                                    disabled={isAnswered}
                                    onClick={() => onAnswerSelect(option)}
                                >
                                    {status === "correct" ? (
                                        <LuCircleCheck size={22} />
                                    ) : status === "incorrect" ? (
                                        <LuCircleX size={22} />
                                    ) : (
                                        <LuCircle size={22} />
                                    )}
                                    {option}
                                </AnswerOption>
                            );
                        })}
                    </OptionsGroup>
                )}

            {/* Written Answer */}
            {question.type === "written" && (
                <OptionsGroup>
                    <AnswerInput
                        type="text"
                        aria-label="Your answer"
                        placeholder="Type your answer..."
                        autoComplete="off"
                        spellCheck={false}
                        value={writtenAnswer}
                        disabled={isAnswered}
                        onChange={(e) =>
                            onWrittenAnswerChange(e.target.value)
                        }
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                onWrittenSubmit();
                            }
                        }}
                    />
                    <QuestionButton
                        type="button"
                        disabled={isAnswered || !writtenAnswer.trim()}
                        onClick={onWrittenSubmit}
                    >
                        <LuCheck size={20} />
                        Check Answer
                    </QuestionButton>
                </OptionsGroup>
            )}

            {/* Flashcard */}
            {question.type === "flashcard" && (
                <OptionsGroup>
                    {!revealed ? (
                        <>
                            <QuestionHint>
                                Try to formulate your answer
                                before revealing it.
                            </QuestionHint>

                            <QuestionButton
                                onClick={() => setRevealed(true)}
                            >
                                <LuEye size={20} />
                                Reveal Answer
                            </QuestionButton>
                        </>
                    ) : (
                        <RevealedAnswer>
                            {question.answer}
                        </RevealedAnswer>
                    )}
                </OptionsGroup>
            )}
        </Card>
    );
}

export default QuestionCard;