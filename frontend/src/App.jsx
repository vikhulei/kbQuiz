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
import ReviewModeBanner from "./components/reviewModeBanner/ReviewModeBanner";
import { allQuestions, categories } from "./data";

import {
  LuRefreshCw,
  LuLogOut
} from "react-icons/lu";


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
  const [reviewQueue, setReviewQueue] = useState([]);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [originalResults, setOriginalResults] = useState(null);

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

  const addToReviewQueue = (question) => {
    setReviewQueue(prev => {
      const alreadyExists = prev.some(
        item => item.id === question.id
      );
      if (alreadyExists) return prev;
      return [...prev, question];
    });
  };

  const removeFromReviewQueue = (questionId) => {
    setReviewQueue(prev =>
      prev.filter(question => question.id !== questionId)
    );
  };

  const evaluateAnswer = (correct) => {
    if (isAnswered || !currentQuestion) return;
    setIsCorrect(correct);
    if (correct) {
      setCorrectCount(prev => prev + 1);
      if (isReviewMode) {
        removeFromReviewQueue(currentQuestion.id);
      }
    } else {
      setIncorrectCount(prev => prev + 1);
      addToReviewQueue(currentQuestion);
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

  const resetSessionState = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setIsQuizComplete(false);
    resetAnswerState();
  };

  const resetQuizState = () => {
    resetSessionState();
    setReviewQueue([]);
    setIsReviewMode(false);
    setOriginalResults(null);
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
      if (!isReviewMode) {
        setOriginalResults({
          totalQuestions,
          correctCount,
          incorrectCount,
          accuracy
        });
      }
      setIsQuizComplete(true);
      return;
    }
    setCurrentIndex(prev => prev + 1);
    resetAnswerState();
  };

  const handleRestartQuiz = () => {

    if (isQuizComplete && reviewQueue.length > 0) {

      const confirmed = window.confirm(
        "Restarting will clear your review queue. " +
        "Are you sure you want to restart?"
      );

      if (!confirmed) return;
    }

    setQuestions(
      prepareQuestions(selectedCategory, isShuffled)
    );

    resetQuizState();
  };

  const reviewCount = reviewQueue.length;

  const isInReviewQueue = reviewQueue.some(
    question => question.id === currentQuestion?.id
  );

  const handleStartReview = () => {
    if (reviewQueue.length === 0) return;
    setQuestions([...reviewQueue]);
    setIsReviewMode(true);
    resetSessionState();
  };

  const handleExitReview = () => {

    if (reviewQueue.length > 0) {

      const confirmed = window.confirm(
        "You still have questions requiring review. " +
        "Exiting will clear your review queue. " +
        "Are you sure you want to exit?"
      );

      if (!confirmed) return;
    }

    handleRestartQuiz();
  };

  // 6. Effects

  // 7. Render
  return (
    <>
      <GlobalStyles />

      <QuizContainer>

        <HeaderSection />

        {isReviewMode ? (
          <ReviewModeBanner />
        ) : (
          <CategorySelector
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        )}

        <p>Review Queue: {reviewCount}</p>

        <p>
          Review IDs: {
            reviewQueue.map(question => question.id).join(", ")
          }
        </p>

        {isQuizComplete ? (
          <>
            <ResultsCard
              totalQuestions={totalQuestions}
              correctCount={correctCount}
              incorrectCount={incorrectCount}
              accuracy={accuracy}
              reviewCount={reviewCount}
              isReviewMode={isReviewMode}
              originalResults={originalResults}
            />

            {reviewCount > 0 && (
              <ActionButton
                label={
                  isReviewMode
                    ? "Continue Review"
                    : "Review Incorrect Answers"
                }
                onClick={handleStartReview}
              />
            )}

            <ActionButton
              label="Restart Quiz"
              icon={LuRefreshCw}
              variant={
                reviewCount > 0
                  ? "secondary"
                  : "primary"
              }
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
              isReviewMode={isReviewMode}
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
              addedToReview={isInReviewQueue}
              isReviewMode={isReviewMode}
            />

            <ActionButton
              label={
                isLastQuestion
                  ? isReviewMode
                    ? "Finish Review"
                    : "Finish Quiz"
                  : "Next Question"
              }
              disabled={!isAnswered}
              onClick={handleNextQuestion}
            />

            {isReviewMode && (
              <ActionButton
                label="Exit Review"
                icon={LuLogOut}
                variant="secondary"
                onClick={handleExitReview}
              />
            )}

          </>
        )}

      </QuizContainer>
    </>
  );
}

export default App;