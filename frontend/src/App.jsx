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
import ResultsCard from "./components/resultsCard/ResultsCard";
import { allQuestions, categories } from "./data";

import { LuRefreshCw } from "react-icons/lu";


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
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isShuffled, setIsShuffled] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [writtenAnswer, setWrittenAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  // 4. Derived values
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isAnswered = isCorrect !== null;
  const correctAnswer = currentQuestion?.type === "written"
    ? currentQuestion.answers.join(" / ")
    : currentQuestion?.answer;
  const answeredCount = correctCount + incorrectCount;
  const progress = totalQuestions > 0
    ? Math.round((answeredCount / totalQuestions) * 100)
    : 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const accuracy = answeredCount > 0
    ? Math.round((correctCount / answeredCount) * 100)
    : 0;


  // 5. Event handlers and quiz logic
  const evaluateAnswer = (correct) => {
    if (isAnswered || !currentQuestion) return;
    setIsCorrect(correct);
    if (correct) {
      setCorrectCount(prev => prev + 1);
    } else {
      setIncorrectCount(prev => prev + 1);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setQuestions(
      prepareQuestions(category, isShuffled)
    );
    resetQuizState();
  };

  const handleShuffleToggle = () => {
    const newShuffleMode = !isShuffled;
    setIsShuffled(newShuffleMode);
    setQuestions(
      prepareQuestions(selectedCategory, newShuffleMode)
    );
    resetQuizState();
  };

  const handleAnswerSelect = (answer) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedAnswer(answer);
    evaluateAnswer(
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
    evaluateAnswer(correct);
  };

  const resetAnswerState = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setWrittenAnswer("");
    setRevealed(false);
  };

  const resetQuizState = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setIsQuizComplete(false);
    resetAnswerState();
  };

  const handleRevealAnswer = () => {
    if (isAnswered || !currentQuestion) return;
    if (currentQuestion.type !== "flashcard") return;
    setRevealed(true);
  };

  const handleFlashcardAssessment = (correct) => {
    if (isAnswered || !currentQuestion) return;
    if (currentQuestion.type !== "flashcard") return;
    if (!revealed) return;
    evaluateAnswer(correct);
  };

  const handleNextQuestion = () => {
    if (!isAnswered || !currentQuestion) return;
    if (isLastQuestion) {
      setIsQuizComplete(true);
      return;
    }
    setCurrentIndex(prev => prev + 1);
    resetAnswerState();
  };

  const handleRestartQuiz = () => {
    setQuestions(
      prepareQuestions(selectedCategory, isShuffled)
    );
    resetQuizState();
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
        {isQuizComplete ? (
          <>
            <ResultsCard
              totalQuestions={totalQuestions}
              correctCount={correctCount}
              incorrectCount={incorrectCount}
              accuracy={accuracy}
            />

            <ActionButton
              label="Restart Quiz"
              icon={LuRefreshCw}
              onClick={handleRestartQuiz}
            />
          </>
        ) : (
          <>
            <ProgressSection
              currentIndex={currentIndex}
              totalQuestions={totalQuestions}
              correctCount={correctCount}
              incorrectCount={incorrectCount}
              progress={progress}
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
              revealed={revealed}
              isCorrect={isCorrect}
              onRevealAnswer={handleRevealAnswer}
              onFlashcardAssessment={handleFlashcardAssessment}
            />

            <FeedbackCard
              isCorrect={isCorrect}
              correctAnswer={
                currentQuestion?.type === "flashcard"
                  ? null
                  : correctAnswer
              }
              explanation={currentQuestion?.explanation}
              addedToReview={false}
            />

            <ActionButton
              label={isLastQuestion
                ? "Finish Quiz"
                : "Next Question"}
              disabled={!isAnswered}
              onClick={handleNextQuestion}
            />
          </>
        )}

      </QuizContainer>
    </>
  );
}

export default App;