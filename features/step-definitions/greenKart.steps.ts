import { Given, Then, When } from "@cucumber/cucumber";
import { actorInTheSpotlight, actorCalled, Wait, Duration } from "@serenity-js/core";
import { Navigate, isVisible } from "@serenity-js/web";
import { Ensure, includes } from '@serenity-js/assertions';
import * as homeTask from "../../src/task/homePageTask";
import * as validate  from "../../src/questions/validateText";
import * as cartPage from "../../src/task/cartPageTask";
import * as checkoutPageTask from "../../src/task/checkoutPageTask";
import * as conditionsTask from "../../src/task/conditionsTask";
import { HomePage } from "../../src/ui/homePage";
import { CartPage } from "../../src/ui/cartPage";
import { CheckoutPage } from "../../src/ui/checkoutPage";
import {ThankYouPage} from "../../src/ui/thankYouPage";


Given('User starts with the GreenKart', async function () {
    await actorCalled('Usuario').attemptsTo(
        Navigate.to('https://rahulshettyacademy.com/seleniumPractise/#/')
    );
});


When('the user type {string} in the field search products', async function (product : string) {
    await actorInTheSpotlight().attemptsTo(
        homeTask.SearchProduct(product)
    );
});

When('the user type a product does not exist {string} in the field search products', async function (product : string) {
    await actorInTheSpotlight().attemptsTo(
        homeTask.SearchProduct(product)
    );
});

When('the user increases the quantity to {string}', async function (quantity : number) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(HomePage.buttonPlus, isVisible()),
        homeTask.IncreaseQuantity(quantity)
    );
});

When('the user select one {string} to add to the cart', async function (product : string) {
    await actorInTheSpotlight().attemptsTo(
        homeTask.AddProductToCart(product),
        homeTask.GoToCart()
    );
});

When('the user select product to add to the cart', async function () {
    await actorInTheSpotlight().attemptsTo(
        homeTask.AddProductToCart2(),
        homeTask.GoToCart()
    );
});

When('the user proceeds to checkout', async function () {
    await actorInTheSpotlight().attemptsTo(
        cartPage.ProceedToCheckout()
    );
});

When('the user should see the product {string} with quantity {string} in the checkout page', async function (product : string, quantity : string) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(CheckoutPage.NameProductinCheckout, isVisible()),
        Ensure.that(validate.ValidateProductInCheckoutPage(), includes(product)),
        Ensure.that(validate.ValidateQuantityInCheckoutPage(), includes(quantity)),
        checkoutPageTask.PlaceTheOrder()
    );
}); 

When('the user selects {string} and terms and conditions', function (country : string) {
    return actorInTheSpotlight().attemptsTo(
        conditionsTask.selectCountry(country),
        conditionsTask.acceptTermsAndConditions(),
        conditionsTask.proceedButton()
    );

});

Then('the user should see {string} in the results', async function (product : string) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(HomePage.productName, isVisible()),
        Ensure.that(validate.ValidateProduct(), includes(product))
    );
});

Then('the user should see the text {string} in the results', async function (expectedText : string) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(HomePage.TxtNoFoundProduct, isVisible()),
        Ensure.that(validate.ValidateTextProductNotFound(), includes(expectedText))
    );
});

Then('in the quantity field the user should see {string} products', async function (quantity : string) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(HomePage.fieldQuantity, isVisible()),
        Ensure.that(validate.ValidateQuantity(), includes(quantity))
    );
});


Then('the {string} should be displayed in the cart icon',async function  (product: string) {
    await actorInTheSpotlight().attemptsTo(
    Wait.upTo(Duration.ofSeconds(10)).until(CartPage.NameProductinCart, isVisible()),
    Ensure.that(validate.ValidateProductINCartIcon(), includes(product))
    );
});

Then('the user should see the order confirmation message  {string}', async function (message : string) {
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Duration.ofSeconds(10)).until(ThankYouPage.TxtThankYouOrder, isVisible()),
        Ensure.that(validate.ValidateMessageTanksForOrder(), includes(message))
    );
});

