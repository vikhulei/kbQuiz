import { LuArrowRight } from "react-icons/lu";

import { Button } from "./ActionBut.styles";

const ActionButton = ({
    label = "Next Question",
    onClick,
    disabled = false,
    icon: Icon = LuArrowRight,
    variant = "primary"
}) => {

    return (
        <Button
            type="button"
            onClick={onClick}
            disabled={disabled}
            $variant={variant}
        >
            {label}
            <Icon size={28} />
        </Button>
    );
};

export default ActionButton;