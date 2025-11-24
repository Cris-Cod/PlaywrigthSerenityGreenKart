import { Actor , AnswerQuestions, Task, Interaction } from "@serenity-js/core";
import { Enter, Click, Text, Attribute, PageElements } from "@serenity-js/web";
import {CheckoutPage} from "../ui/checkoutPage";

export const PlaceTheOrder = () =>
    Task.where(`actor places the order`,
        Click.on(CheckoutPage.buttonPlaceOrder)
    );  
