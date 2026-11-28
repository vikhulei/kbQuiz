import networkingQuestions from "./networking";
import entraQuestions from "./entra";
import virtualizationQuestions from "./virtualization";

export const allQuestions = [
    ...networkingQuestions,
    ...entraQuestions,
    ...virtualizationQuestions
];

export const categories = [
    ...new Set(allQuestions.map(question => question.category))
].sort();