import { PageElement, By } from '@serenity-js/web';

export class CartPage {

    static NameProductinCart = PageElement.located(By.xpath("(//div[@class='product-info']/p[1])[1]"))
        .describedAs('Name Product in Cart');

    static PriceProductinCart = PageElement.located(By.css(".product-price"))
        .describedAs('Price Product in Cart');

    static buttonProceedToCheckout = PageElement.located(By.xpath("//button[text()='PROCEED TO CHECKOUT']"))
        .describedAs('Button Proceed To Checkout');

}