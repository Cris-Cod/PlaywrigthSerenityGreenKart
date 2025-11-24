import { PageElement, By } from '@serenity-js/web';

export class ThankYouPage {

    static TxtThankYouOrder = PageElement.located(By.xpath("(//span)[2]"))
        .describedAs('Text Thank You for Your Order');
}