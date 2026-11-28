import GlobalStyles from "./Global.styles";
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

console.log("Questions:", allQuestions);
console.log("Total questions:", allQuestions.length);
console.log("Categories:", categories);

  // 3. State

  // 4. Derived values

  // 5. Event handlers and quiz logic

  // 6. Effects

  // 7. Render
  return (
    <>
      <GlobalStyles />
      <QuizContainer>
        <HeaderSection />
        <CategorySelector />
        <ProgressSection />
        <QuestionCard />
        <FeedbackCard
          isCorrect={false}
          correctAnswer="DNS"
          explanation="DNS resolves domain names to IP addresses."
          addedToReview={true}
        />
        <ActionButton
          label="Restart Quiz"
          disabled={false}
          onClick={() => console.log("Next question")}
        />

      </QuizContainer>
    </>
  );
}

export default App;