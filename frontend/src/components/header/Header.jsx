import {
    Header,
    Brand,
    AppTitle,
    SettingsButton
} from "./Header.styles";

import {
    LuGraduationCap,
    LuSettings,
} from "react-icons/lu";


const HeaderSection = () => {
    return (
        <Header>
            <Brand>
                <LuGraduationCap size={36} />
                <AppTitle>Quick Quiz</AppTitle>
            </Brand>

            <SettingsButton aria-label="Settings">
                <LuSettings size={26} />
            </SettingsButton>
        </Header>
    )
}

export default HeaderSection