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
                <LuGraduationCap size={28} />
                <AppTitle>Quick Quiz</AppTitle>
            </Brand>

            <SettingsButton aria-label="Settings">
                <LuSettings size={22} />
            </SettingsButton>
        </Header>
    )
}

export default HeaderSection