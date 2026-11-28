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


function App() {

  const [questions, setQuestions] = useState(allQuestions)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isShuffled, setIsShuffled] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  // 4. Derived values
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isAnswered = isCorrect !== null;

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

  const resetAnswerState = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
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
        />
        <FeedbackCard
          isCorrect={isCorrect}
          correctAnswer={currentQuestion?.answer}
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