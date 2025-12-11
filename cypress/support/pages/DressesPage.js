// cypress/e2e/pages/DressesPage.js
require('cypress-xpath');

class DressesPage {
    constructor() {
        this.menuButton = "button[data-qa-id='layout-header-toggle-menu']";
        this.dressCategoryLink = "li[data-seocategoryid='1066'] > a[data-qa-action='unfold-category']";
        this.firstRowItems = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li:nth-child(1) > ul:nth-child(1) > li img";
        this.sizeMButton = "//button[./div[text()='M']]";
        this.addToCartButton = "button[data-qa-action='add-to-cart']";
        this.cartNotificationDrawer = "div.add-to-cart-notification__container[role='dialog']";
        this.sizeList = "ul.size-selector-sizes";

    }

    goToDressesCategory() {
        const dressImage = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li:nth-child(1) > ul:nth-child(1) > li.product-grid-product._product.product-grid-product--ZOOM1-columns.product-grid-product--1th-column > div.product-grid-product__figure > a > div > div > div > img";
        cy.safeVisitAndClick("https://www.zara.com/il/he/woman-dresses-l1066.html?v1=2420896",dressImage);
        //cy.get("section.product-grid").should("be.visible");
        cy.log("✔ נכנסנו לקטגוריית שמלות");
    }

    selectDress() {
        const dressImage = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li:nth-child(1) > ul:nth-child(1) > li.product-grid-product._product.product-grid-product--ZOOM1-columns.product-grid-product--1th-column > div.product-grid-product__figure > a > div > div > div > img";

    // לגלול אל התמונה הראשונה וללחוץ עליה
    cy.get(dressImage)
      .scrollIntoView({ offset: { top: -200, left: 0 } })
      .click({ force: true });

    cy.log("✔ נלחצה התמונה הראשונה בקטגוריית שמלות");
    }


    selectSizeM() {
        cy.xpath(this.sizeMButton).click({ force: true });
        cy.get(this.sizeList).should("not.exist");
    }
addToCart() {
    // קליק ראשון לפתיחת בורר מידות
    cy.get(this.addToCartButton).first().click({ force: true });

    // בחירת מידה
    this.selectSizeM();

    // קליק שני להוספה לסל
    //cy.get(this.addToCartButton).first().click({ force: true });

    // טיפול ב־cart notification בצורה בטוחה
    cy.get('body').then(($body) => {
        const drawer = $body.find(this.cartNotificationDrawer);
        if (drawer.length) {
            cy.wrap(drawer).should('be.visible');
            cy.get("button[data-qa-action='close-cart-notification']").then(($btn) => {
                if ($btn.length) {
                    cy.wrap($btn[0]).click({ force: true });
                }
            });
        } else {
            cy.log("Cart notification לא הופיע – ממשיכים בלי סגירה");
        }
    });
}


    getPrice() {
        return cy.get("div.money-amount--highlight span.money-amount__main")
            .invoke("text")
            .then((text) => parseFloat(text.replace("₪", "").replace(",", "").trim()));
    }

    addDressToCart() {
        //this.goToDressesCategory();
        //this.selectDress();
        const name = "שמלת מעוצבת";
        this.addToCart();
        cy.wait(25000); // מחכה לסגירת ההודעה
        return this.getPrice().then((price) => ({ name, price }));
    }
}


export default new DressesPage();
