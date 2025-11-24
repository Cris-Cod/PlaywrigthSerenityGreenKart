import { PageElement, By, PageElements } from '@serenity-js/web';

export class HomePage {
    static boxSearch = PageElement.located(By.css(".search-keyword"))
        .describedAs('Field Search');
    
    static buttonSearch = PageElement.located(By.css(".search-button"))
        .describedAs('Button Search');

    static productName = PageElement.located(By.xpath("//h4[@class='product-name']"))
        .describedAs('Name Product');

    static TxtNoFoundProduct = PageElement.located(By.xpath("//div[@class='no-results']/h2"))
        .describedAs('Text No Found Product');

    static buttonPlus = PageElement.located(By.css(".increment"))
        .describedAs('Button Plus');

    static fieldQuantity = PageElement.located(By.css(".quantity"))
        .describedAs('Field Quantity');

    static buttonAddToCart = PageElement.located(By.xpath("//div[@class='product-action']/button"))
        .describedAs('Button Add To Cart');

    static cartIcon = PageElement.located(By.css(".cart-icon"))
        .describedAs('Cart Icon');

    static products = PageElements.located(By.css(".product"))
        .describedAs('Products List');
}