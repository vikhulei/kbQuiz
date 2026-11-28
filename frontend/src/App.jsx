import GlobalStyles from "./Global.styles";

import { useState } from "react";

import {
  QuizContainer,
} from "./App.styles";
import HeaderSection from "./components/header/Header";
import CategorySelector from "./components/categorySelector/CategorySelector";
import ProgressSection from "./components/progressSection/ProgressSection";
import QuestionCard from "./components/questionCard/QuestionCard";
import FeedbackCard from "./components/feedbackCard/FeedbackCard";
import ActionButton from "./components/actionButton/actionButton";
import { allQuestions, categories } from "./data";


//Fisher–Yates shuffle algorithm. It provides an unbiased random ordering

const shuffleQuestions = (questions) => {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] =
      [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

//This function combines filtering and shuffling in one place, allowing us to reuse it in multiple event handlers.

const prepareQuestions = (category, isShuffled) => {
  const filteredQuestions = category === "all"
    ? allQuestions
    : allQuestions.filter(
      question => question.category === category
    );
  return isShuffled
    ? shuffleQuestions(filteredQuestions)
    : filteredQuestions;
}


const normalizeAnswer = (answer) => {
  return answer
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}



function App() {

  const [questions, setQuestions] = useState(allQuestions)
  const [currentIndex, setCurrentIndex] = useState(2)
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isShuffled, setIsShuffled] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [writtenAnswer, setWrittenAnswer] = useState("");

  // 4. Derived values
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isAnswered = isCorrect !== null;
  const correctAnswer = currentQuestion?.type === "written"
    ? currentQuestion.answers.join(" / ")
    : currentQuestion?.answer;

  // 5. Event handlers and quiz logic
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setQuestions(
      prepareQuestions(category, isShuffled)
    );
    setCurrentIndex(0);
    resetAnswerState();
  };

  const handleShuffleToggle = () => {
    const newShuffleMode = !isShuffled;
    setIsShuffled(newShuffleMode);
    setQuestions(
      prepareQuestions(selectedCategory, newShuffleMode)
    );
    setCurrentIndex(0);
    resetAnswerState();
  };

  const handleAnswerSelect = (answer) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedAnswer(answer);
    setIsCorrect(
      answer === currentQuestion.answer
    );
  };

  const handleWrittenSubmit = () => {
    if (isAnswered || !currentQuestion) return;
    if (currentQuestion.type !== "written") return;
    if (!writtenAnswer.trim()) return;
    const normalizedInput = normalizeAnswer(writtenAnswer);
    const correct = currentQuestion.answers.some(
      answer => normalizeAnswer(answer) === normalizedInput
    );
    setSelectedAnswer(writtenAnswer);
    setIsCorrect(correct);
  };

  const resetAnswerState = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setWrittenAnswer("");
  };

  // 6. Effects

  // 7. Render
  return (
    <>
      <GlobalStyles />
      <QuizContainer>
        <HeaderSection />
        <CategorySelector
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        <ProgressSection
          isShuffled={isShuffled}
          onShuffleToggle={handleShuffleToggle}
        />
        <QuestionCard
          key={currentQuestion?.id}
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          onAnswerSelect={handleAnswerSelect}
          writtenAnswer={writtenAnswer}
          onWrittenAnswerChange={setWrittenAnswer}
          onWrittenSubmit={handleWrittenSubmit}
        />
        <FeedbackCard
          isCorrect={isCorrect}
          correctAnswer={correctAnswer}
          explanation={currentQuestion?.explanation}
          addedToReview={false}
        />
        <ActionButton
          label="Next Question"
          disabled={!isAnswered}
          onClick={() => console.log("Next question")}
        />

      </QuizContainer>
    </>
  );
}

export default App;