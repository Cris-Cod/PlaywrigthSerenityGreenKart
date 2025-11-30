import { Duration, Question, Wait } from "@serenity-js/core";
import { Text, isVisible, Attribute } from "@serenity-js/web";
import { HomePage } from "../ui/homePage";
import {CartPage} from "../ui/cartPage";
import {CheckoutPage} from "../ui/checkoutPage";
import {ThankYouPage } from "../ui/thankYouPage";

export const ValidateProduct = () => 
    Question.about<string>('the displayed name', async actor => {
        const name = await Text.of(HomePage.productName).answeredBy(actor)
        return name.trim()
    });

export const ValidateTextProductNotFound = () => 
    Question.about<string>('the no products message', async actor => {
        const txtNoProduct = await Text.of(HomePage.TxtNoFoundProduct).answeredBy(actor);
        return txtNoProduct.trim();
    });

export const ValidateQuantity = () => 
    Question.about<string>('the quantity field value', async actor => {
        const quantity = await actor.answer(Attribute.called('value').of(HomePage.fieldQuantity));
        return quantity.trim();
    });

export const ValidateProductINCartIcon = () =>
    Question.about<string>('the product it is the cart', async actor => {
        const nameProductInCart = await Text.of(CartPage.NameProductinCart).answeredBy(actor);
        return nameProductInCart.trim();
    });

export const ValidateProductInCheckoutPage = () =>
    Question.about<string>('the product name in checkout page', async actor => {
        const nameProductInCheckout = await Text.of(CheckoutPage.NameProductinCheckout).answeredBy(actor);
        return nameProductInCheckout.trim();
    });

export const ValidateQuantityInCheckoutPage = () =>
    Question.about<string>('the product quantity in checkout page', async actor => {
        const quantityInCheckout = await Text.of(CheckoutPage.quantityProductinCheckout).answeredBy(actor);
        return quantityInCheckout.trim();
    });

export const ValidateMessageTanksForOrder = () =>
    Question.about<string>('the order confirmation message', async actor => {
        const messageOrder = await Text.of(ThankYouPage.TxtThankYouOrder).answeredBy(actor);
        return messageOrder.replace('\n', ' ').trim();
    });