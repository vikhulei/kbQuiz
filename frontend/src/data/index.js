import networkingQuestions1 from "./networking1";
import networkingQuestions2 from "./networking2";
import networkingQuestions3 from "./networking3";
import networkingProcesses from "./networkingProcesses";
import entraQuestions from "./entra";
import entraLabQuestions from "./entraLab";
import virtualizationQuestions from "./virtualization";
import exchangeQuestions from "./exchange"

export const allQuestions = [
    ...networkingQuestions1,
    ...networkingQuestions2,
    ...networkingQuestions3,
    ...networkingProcesses,
    ...entraQuestions,
    ...entraLabQuestions,
    ...virtualizationQuestions,
    ...exchangeQuestions
];

export const categories = [
    ...new Set(allQuestions.map(question => question.category))
].sort();
