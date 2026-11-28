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

function App() {

  const [questions, setQuestions] = useState(allQuestions)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("all");

  // 4. Derived values
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  // 5. Event handlers and quiz logic
  const handleCategoryChange = (category) => {

    setSelectedCategory(category);

    const filteredQuestions = category === "all"
      ? allQuestions
      : allQuestions.filter(
        question => question.category === category
      );

    setQuestions(filteredQuestions);
    setCurrentIndex(0);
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
        <ProgressSection />
        <QuestionCard
          key={currentQuestion?.id}
          question={currentQuestion}
        />
        <FeedbackCard
          isCorrect={null}
        />
        <ActionButton
          label="Next Question"
          disabled={true}
        // onClick={() => console.log("Next question")}
        />

      </QuizContainer>
    </>
  );
}

export default App;