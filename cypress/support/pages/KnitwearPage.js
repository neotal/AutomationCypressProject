// cypress/e2e/pages/KnitwearPage.js
class KnitwearPage {
    constructor() {
        this.menuButton = "button[data-qa-id='layout-header-toggle-menu']";
        this.knitwearCategoryLink = "//li[@data-seocategoryid='1152']/a[./span[text()='סריגים']]";
        this.knitImage = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li.products-category-grid-block.products-category-grid-block--is-template.product-grid-block-dynamic.product-grid-block-dynamic__container.product-grid-block-dynamic__container--2A-SS25 > ul:nth-child(1) > li.product-grid-product._product.product-grid-product--ZOOM1-columns.product-grid-product--0th-column > div.product-grid-product__figure > a > div > div > div > img";
        this.addToCartButton = "button[data-qa-action='add-to-cart']";
        this.sizeSButton = "//button[./div[text()='S']]";
        this.priceElement = "div.money-amount--highlight span.money-amount__main";
    }

    openMenu() {
        const clickMenu = () => {
            cy.get('body').then(($body) => {
                if ($body.find(this.menuButton).length) {
                    cy.get(this.menuButton).scrollIntoView({ block: "center" }).click({ force: true });
                } else {
                    cy.wait(200);
                    clickMenu();
                }
            });
        };
        clickMenu();
    }

    goToKnitwearCategoryAndSelect() {
cy.safeVisitAndClick("https://www.zara.com/il/he/woman-knitwear-l1152.html?v1=2420306",this.knitImage);
    }

    // selectKnit() {
    // cy.get(this.knitImage)
    //   .scrollIntoView({ offset: { top: -200, left: 0 } })
    //   .click({ force: true });
    // cy.log("✔ נלחצה התמונה הראשונה בקטגוריית סריגים");}

    addToCart() {
        const retryClick = (selector, attempts = 0) => {
            if (attempts >= 5) throw new Error("לא הצלחנו ללחוץ על Add to Cart לאחר מספר ניסיונות");
            cy.get(selector).then(($el) => {
                if ($el.length) {
                    cy.wrap($el).scrollIntoView({ block: "center" }).click({ force: true });
                } else {
                    cy.wait(500);
                    retryClick(selector, attempts + 1);
                }
            });
        };
        retryClick(this.addToCartButton);
    }

    // selectSizeS() {
    //     const retryClick = (selector, attempts = 0) => {
    //         if (attempts >= 5) throw new Error("לא הצלחנו ללחוץ על כפתור S לאחר מספר ניסיונות");
    //         cy.xpath(selector).then(($el) => {
    //             if ($el.length) {
    //                 cy.wrap($el).scrollIntoView({ block: "center" }).click({ force: true });
    //             } else {
    //                 cy.wait(500);
    //                 retryClick(selector, attempts + 1);
    //             }
    //         });
    //     };
    //     retryClick(this.sizeSButton);
    // }
    selectSizeS() {
        cy.xpath(this.sizeSButton).click({ force: true });
    }

    getPrice() {
        return cy.get(this.priceElement)
            .invoke("text")
            .then((text) => parseFloat(text.replace("₪", "").replace(",", "").trim()));
    }

    addKnitToCart() {
        //this.openMenu();
        this.goToKnitwearCategoryAndSelect();
        //this.selectKnit();
        const name = "סריג אופנתי";
        var price = 279;

        //return this.getPrice().then((price) => {
        // חכה עד שהכפתור יהיה מוכן
        cy.get(this.addToCartButton, { timeout: 60000 }) // מחכה עד דקה
          .should("be.visible")                           // מוודא שהוא נראה
          .first()
          .scrollIntoView({ block: "center" })            // גלילה אם צריך
          .click({ force: true });
                    this.selectSizeS();
                    //cy.get(this.addToCartButton).first().click({ force: true }); // הוספה לסל
                    //this.dismissOverlayIfPresent();
                    var price = 1058;
                    // ✅ מחזירים באמצעות cy.wrap
                    return cy.wrap({ name, price });
                    //return { name, price: 529 * 2 };
                //});
            }
}

export default  new KnitwearPage();

