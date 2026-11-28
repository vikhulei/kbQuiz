import { LuLayers } from "react-icons/lu";

import {
    CategoryWrapper,
    CategoryIcon,
    CategorySelect
} from "./CategorySelector.styles";

const CategorySelector = ({
    categories,
    selectedCategory,
    onCategoryChange
}) => {
    return (
        <CategoryWrapper>

            <CategoryIcon>
                <LuLayers size={22} />
            </CategoryIcon>

            <CategorySelect
                aria-label="Question category"
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
            >
                <option value="all">
                    All Categories
                </option>

                {categories.map(category => (
                    <option
                        key={category}
                        value={category}
                    >
                        {category}
                    </option>
                ))}

            </CategorySelect>

        </CategoryWrapper>
    );
}

export default CategorySelector;