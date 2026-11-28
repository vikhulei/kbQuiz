import {
  CategoryWrapper,
  CategoryIcon,
  CategorySelect
} from "./CategorySelector.styles"

import {
  LuLayers
} from "react-icons/lu";

const CategorySelector = () => {
    return (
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
    )
}

export default CategorySelector