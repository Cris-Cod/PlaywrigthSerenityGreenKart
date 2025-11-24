import { PageElement, By } from '@serenity-js/web';

export class TermConditionsPage {

    static checkboxAgree = PageElement.located(By.css(".chkAgree"))
        .describedAs('Checkbox Agree Terms and Conditions');

    static dropdownCountry = PageElement.located(By.xpath("//select"))
        .describedAs('Dropdown Country');

    static buttonProceed = PageElement.located(By.xpath("//button"))
        .describedAs('Button Proceed');

}