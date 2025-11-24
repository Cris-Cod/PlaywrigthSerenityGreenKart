import { Actor , AnswerQuestions, Task, Interaction } from "@serenity-js/core";
import { Enter, Click, Text, Attribute, PageElements } from "@serenity-js/web";
import { CartPage } from "../ui/cartPage";


export const ProceedToCheckout = () =>
    Task.where(`actor proceeds to checkout`,
        Click.on(CartPage.buttonProceedToCheckout)
    );