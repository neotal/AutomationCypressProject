// cypress/e2e/pages/ShoppingCartPage.js
class ShoppingCartPage {
    constructor() {
        this.cartLink = "#theme-app > div > div > header > ul > li:nth-child(4) > a";
        this.cartTotalSelector = "span.order-totals-table-total__amount span.money-amount__main";
        this.proceedToCheckoutButton = "button[data-qa-id='go-to-checkout-button']";
    }

    getCartTotal() {
        cy.get(this.cartLink).click({ force: true });
        // const plusButton = "#main > div > div:nth-child(2) > div > div > div > ul > li:nth-child(1) > div.shop-cart-item__details > div.shop-cart-item__details-container > div > div.zds-quantity-selector > div.zds-quantity-selector__increase";
        // cy.get(plusButton).click({ force: true });

        return cy.get(this.cartTotalSelector).invoke("text").then((text) => parseFloat(text.replace("₪", "").replace(",", "").trim()));
    }

    proceedToCheckout() {
        cy.get("button[data-qa-id='shop-continue']").click({ force: true });
        cy.get("a.continue-as-guest-link").click({ force: true });
    }
}

export default new ShoppingCartPage();
