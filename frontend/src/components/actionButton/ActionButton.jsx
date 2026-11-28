import { LuArrowRight } from "react-icons/lu";

import { Button } from "./actionButton.styles";

function ActionButton({
    label = "Next Question",
    onClick,
    disabled = false
}) {
    return (
        <Button
            type="button"
            onClick={onClick}
            disabled={disabled}
        >
            {label}
            <LuArrowRight size={22} />
        </Button>
    );
}

export default ActionButton;