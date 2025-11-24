import { PageElement, By } from '@serenity-js/web';

export class CheckoutPage {

    static NameProductinCheckout = PageElement.located(By.css(".product-name"))
        .describedAs('Name Product in Checkout');
    
    static PriceProductinCheckout = PageElement.located(By.xpath("(//p[@class='amount'])[1]"))
        .describedAs('Price Product in Checkout'); 

    static TotalPriceinCheckout = PageElement.located(By.xpath("(//p[@class='amount'])[2]"))
        .describedAs('Total Price in Checkout');

    static quantityProductinCheckout = PageElement.located(By.css(".quantity"))
        .describedAs('Quantity Product in Checkout');

    static fieldPromoCode = PageElement.located(By.css(".promoCode"))
        .describedAs('Field Promo Code');

    static buttonApplyPromo = PageElement.located(By.css(".promoBtn"))
        .describedAs('Button Apply Promo');

    static numberItems = PageElement.located(By.xpath("//b[text()='No. of Items     : ']/following-sibling::text()[1]"))
        .describedAs('Number Items in Cart');

    static totalAmount = PageElement.located(By.css(".totAmt"))
        .describedAs('Total Amount in Cart');

    static discountAmount = PageElement.located(By.css(".discountPerc"))
        .describedAs('Discount Amount in Cart');

    static totalAfterDiscount = PageElement.located(By.css(".discountAmt"))
        .describedAs('Total After Discount in Cart');

    static buttonPlaceOrder = PageElement.located(By.xpath("//button[text()='Place Order']"))
        .describedAs('Button Place Order');
}