import GlobalStyles from "./Global.styles";
import {
  QuizContainer,
} from "./App.styles";
import HeaderSection from "./components/header/Header";
import CategorySelector from "./components/categorySelector/CategorySelector";
import ProgressSection from "./components/progressSection/ProgressSection";
import QuestionCard from "./components/questionCard/QuestionCard";

function App() {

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

        {/* Question Card */}

        {/* Feedback Card */}

        {/* Action Button */}

      </QuizContainer>
    </>
  );
}

export default App;