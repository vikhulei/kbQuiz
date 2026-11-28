import {
  ProgressSectionWrapper,
  ProgressRow,
  QuestionCounter,
  ShuffleButton,
  ScoreGroup,
  ScoreItem,
  ProgressPercentage,
  ProgressTrack,
  ProgressFill
} from "./ProgressSection.styles";

import {
  LuShuffle,
  LuCircleCheck,
  LuCircleX
} from "react-icons/lu";


const ProgressSection = () => {
    return (
        <ProgressSectionWrapper>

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

        </ProgressSectionWrapper>
    )
}

export default ProgressSection