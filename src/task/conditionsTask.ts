import { Actor , AnswerQuestions, Task, Interaction } from "@serenity-js/core";
import { Enter, Click, Text, Attribute, PageElements, Select, Selected } from "@serenity-js/web";
import {TermConditionsPage} from "../ui/term&ConditionsPage";

export const selectCountry = (country: string) =>
    Task.where(`actor selects country from dropdown`,
        Select.value(country).from(TermConditionsPage.dropdownCountry)
    );

export const acceptTermsAndConditions = () =>
    Task.where(`actor accepts terms and conditions`,
        Click.on(TermConditionsPage.checkboxAgree)
    );

export const proceedButton = () =>
    Task.where(`actor clicks on proceed button`,
        Click.on(TermConditionsPage.buttonProceed)
    );