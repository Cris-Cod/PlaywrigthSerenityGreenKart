import { Actor , AnswerQuestions, Task, Interaction } from "@serenity-js/core";
import { Enter, Click, Text, Attribute, PageElements } from "@serenity-js/web";
import { HomePage } from "../ui/homePage";

export const SearchProduct = (nameProduct: string) =>
    Task.where(`#actor validate name product`, 
        Enter.theValue(nameProduct).into(HomePage.boxSearch),
        Click.on(HomePage.buttonSearch),
    );

export const IncreaseQuantity = (quantity: number) =>
    Task.where(`actor increases product quantity`, 
        Interaction.where(`read element quantity`, async(actor: Actor) => {
            const value = await actor.answer(Attribute.called('value').of(HomePage.fieldQuantity));
            console.log(`Current quantity value: ${value}`);
            let currentQuantity = parseInt(value);

            while (currentQuantity < quantity) {
                await actor.attemptsTo(
                    Click.on(HomePage.buttonPlus)
                );
                currentQuantity++;
            }
        })
    );

export const AddProductToCart = (name : string) =>
    Task.where(`actor adds product to the cart`,
        Interaction.where(`click on add to cart button`, async (actor : Actor) => {
            const countProducts = await HomePage.products.count().answeredBy(actor);
            for (let index = 0; index < countProducts; index++) {
                const productName = await Text.of(HomePage.products.nth(index)).answeredBy(actor);
                if (productName.includes(name)) {
                    await actor.attemptsTo(
                        Click.on(HomePage.buttonAddToCart.of(
                            HomePage.products.nth(index)
                        ))
                    );
                    break;
                }
            }
        })

    );


export const AddProductToCart2 = () =>
    Task.where(`actor add product to the cart`,
        Click.on(HomePage.buttonAddToCart)
    );

export const GoToCart = () =>
    Task.where(`actor goes to the cart`,
        Click.on(HomePage.cartIcon)
    );