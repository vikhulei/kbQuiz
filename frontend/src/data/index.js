import networkingQuestions from "./networking";
import entraQuestions from "./entra";
import virtualizationQuestions from "./virtualization";
import exchangeQuestions from "./exchange"

export const allQuestions = [
    ...networkingQuestions,
    ...entraQuestions,
    ...virtualizationQuestions,
    ...exchangeQuestions
];

export const categories = [
    ...new Set(allQuestions.map(question => question.category))
].sort();