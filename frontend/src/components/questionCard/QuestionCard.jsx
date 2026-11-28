import { useState } from "react";

import {
    LuCircle,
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

// Temporary question for testing
const question = {
    id: "net-001",
    type: "multiple-choice",
    category: "Networking",
    question: "Which protocol resolves domain names to IP addresses?",
    options: ["DHCP", "DNS", "SMTP", "SNMP"],
    answer: "DNS",
    explanation: "DNS resolves domain names to IP addresses."
};

function QuestionCard() {

    const [revealed, setRevealed] = useState(false);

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
                    {question.options.map((option) => (
                        <AnswerOption key={option}>
                            <LuCircle size={22} />
                            {option}
                        </AnswerOption>
                    ))}
                </OptionsGroup>
            )}

            {/* Written Answer */}
            {question.type === "written" && (
                <OptionsGroup>
                    <AnswerInput
                        type="text"
                        aria-label="Your answer"
                        placeholder="Type your answer..."
                    />

                    <QuestionButton>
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