import GlobalStyles from "./Global.styles";
import {
  QuizContainer,
  Header,
  Brand,
  AppTitle,
  SettingsButton,
  CategoryWrapper,
  CategoryIcon,
  CategorySelect,
  ProgressSection,
  ProgressRow,
  QuestionCounter,
  ShuffleButton,
  ScoreGroup,
  ScoreItem,
  ProgressPercentage,
  ProgressTrack,
  ProgressFill
} from "./App.styles";
import {
  LuGraduationCap,
  LuSettings,
  LuLayers,
  LuShuffle,
  LuCircleCheck,
  LuCircleX
} from "react-icons/lu";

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

        {/* Header */}
        <Header>
          <Brand>
            <LuGraduationCap size={36} />
            <AppTitle>Quick Quiz</AppTitle>
          </Brand>

          <SettingsButton aria-label="Settings">
            <LuSettings size={26} />
          </SettingsButton>
        </Header>
        {/* Category Selector */}
        <CategoryWrapper>
          <CategoryIcon>
            <LuLayers size={22} />
          </CategoryIcon>

          <CategorySelect aria-label="Question category">
            <option value="all">All Categories</option>
            <option value="networking">Networking</option>
            <option value="entra">Entra ID</option>
            <option value="microsoft365">Microsoft 365</option>
            <option value="intune">Intune</option>
            <option value="exchange">Exchange</option>
            <option value="activeDirectory">Active Directory</option>
            <option value="citrix">Citrix</option>
          </CategorySelect>
        </CategoryWrapper>
        {/* Progress Section */}
        <ProgressSection>

          <ProgressRow>
            <QuestionCounter>
              Question 3 of 20
            </QuestionCounter>

            <ShuffleButton>
              <LuShuffle size={16} />
              Shuffled
            </ShuffleButton>
          </ProgressRow>

          <ProgressRow>
            <ScoreGroup>
              <ScoreItem $correct={true}>
                <LuCircleCheck size={18} />
                2 Correct
              </ScoreItem>

              <ScoreItem $correct={false}>
                <LuCircleX size={18} />
                1 Incorrect
              </ScoreItem>
            </ScoreGroup>

            <ProgressPercentage>
              15%
            </ProgressPercentage>
          </ProgressRow>

          <ProgressTrack>
            <ProgressFill $progress={15} />
          </ProgressTrack>

        </ProgressSection>
        {/* Question Card */}

        {/* Feedback Card */}

        {/* Action Button */}

      </QuizContainer>
    </>
  );
}

export default App;