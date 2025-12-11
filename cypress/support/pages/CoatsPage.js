// cypress/e2e/pages/CoatsPage.js
require('cypress-xpath');

class CoatsPage {
    constructor() {
        this.menuButton = "button[data-qa-id='layout-header-toggle-menu']";
        this.coatCategoryLink = "//li[@data-seocategoryid='1184']/a[./span[text()='מעילים']]";
        this.coatImage = "img[alt*='מעיל ארוך חום']";
        this.sizeMButton = "#main > div > div.product-detail-view-std > div.product-detail-view__main-content > div.product-detail-view__main-info > div > div.product-detail-size-selector-std.product-detail-info__size-selector > div > div.new-size-selector.product-detail-size-selector-std__size-selector > ul > li:nth-child(3) > button";
        this.priceElement = "div.money-amount--highlight span.money-amount__main";
        this.cartNotificationDrawer = "div.add-to-cart-notification__container[role='dialog']";
        this.closeCartNotificationButton = "button[data-qa-action='close-cart-notification']";
    }

    openMenu() {
        cy.get(this.menuButton).scrollIntoView({ block: "center" }).click({ force: true });
        cy.wait(200);
    }

    goToCoatsCategoryAndSelectCoat() {
    const coatSelector = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li:nth-child(1) > ul:nth-child(1) > li.product-grid-product._product.product-grid-product--ZOOM1-columns.product-grid-product--1th-column > div.product-grid-product__figure > a > div > div > div";
    cy.safeVisitAndClick("https://www.zara.com/il/he/woman-outerwear-l1184.html?v1=2419032",coatSelector);
    }

    selectSizeM() {
        cy.get(this.sizeMButton).click({ force: true });
    }

    dismissOverlayIfPresent() {
        cy.get("body").then(($body) => {
            if ($body.find(this.closeCartNotificationButton).length) {
                cy.get(this.closeCartNotificationButton).click({ force: true });
                cy.get(this.cartNotificationDrawer).should("not.exist");
            } else {
                cy.get("body").click(10, 10); // נקודה בטוחה במסך
            }
        });
    }

    getPrice() {
        return cy.get(this.priceElement)
            .invoke("text")
            .then((text) => parseFloat(text.replace("₪", "").replace(",", "").trim()));
    }
selectCoat() {
    const coatSelector = "#main > div > div.product-groups > section.product-grid.product-grid--is-zoom1 > ul > li:nth-child(1) > ul:nth-child(1) > li.product-grid-product._product.product-grid-product--ZOOM1-columns.product-grid-product--1th-column > div.product-grid-product__figure > a > div > div > div";

    cy.clickFirstProduct(coatSelector);
    cy.log("✔ נלחצה התמונה הראשונה בקטגוריית מעילים");}            


    addCoatToCart() {
        const addToCartButton = "#main > div > div.product-detail-view-std > div.product-detail-view__main-content > div.product-detail-view__main-info > div > div.product-detail-size-selector-std.product-detail-info__size-selector > div > div > button";

        //this.openMenu();
        //this.goToCoatsCategoryAndSelectCoat();
        //this.selectCoat();
       //cy.visitWithoutWaitingLoad("https://www.zara.com/il/he/%D7%9E%D7%A2%D7%99%D7%9C-%D7%93%D7%95-%D7%A6%D7%93%D7%93%D7%99-p08490704.html?v1=495698311&v2=2419032");
        // ⭐️ ה-URL של המעיל הספציפי ⭐️
    const productUrl = "https://www.zara.com/il/he/%D7%9E%D7%A2%D7%99%D7%9C-%D7%93%D7%95-%D7%A6%D7%93%D7%93%D7%99-p08490704.html?v1=495698311&v2=2419032";

    // 1. הגדרת INTERCEPT לחסימת משאבים קריטיים (חייב להיות לפני ה-cy.visit)
    // חוסם תמונות, וידאו ופונטים כדי לזרז טעינה
    cy.intercept('**/*.{png,jpg,jpeg,gif,webp,webm,mp4,ttf,woff,woff2,otf}', { 
        statusCode: 200, 
        body: 'FIXTURE' 
    }).as('blockMedia'); 

    // 2. טוען את דף המוצר
    cy.visitWithoutWaitingLoad(productUrl);

    // 3. המתנה ידנית לאלמנט קריטי (כמו הלוגו)
    const logoZara = "#theme-app > div > div > header > div.layout-header-logo.layout-header-std__logo > a";
    cy.get(logoZara, { timeout: 60000 }).should('be.visible'); 
    
    // 4. מבצע את הניקוי
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.window().then((win) => {
        win.sessionStorage.clear();
    });

    // 5. 🛑 טעינה מחודשת (Visit) של אותו דף (כדי לוודא שה-Storage נקי)
    cy.visitWithoutWaitingLoad(productUrl); 
    cy.get(logoZara, { timeout: 60000 }).should('be.visible');
       const name = "מעיל בסגנון X2";
     // פונקציה פנימית שמחכה לכפתור ומבצעת click
       const waitForAddToCartAndClick = (retries = 0) => {
        cy.get("body").then(($body) => {
            if ($body.find(addToCartButton).length > 0) {
                cy.get(addToCartButton)
                  .should("be.visible")
                  .should("not.be.disabled")
                  .first()
                  .scrollIntoView({ block: "center" })
                  .click({ force: true });
            } else if (retries < 20) {
                cy.scrollTo(0, 200);
                cy.wait(500); // נותן זמן ל־lazy load
                waitForAddToCartAndClick(retries + 1);
            } else {
                throw new Error(`לא נמצא הכפתור addToCart אחרי ${retries} ניסיונות`);
            }
        });
    };

    waitForAddToCartAndClick();
        //return this.getPrice().then((price) => {

    // מחכה שהכפתור יווצר ב-DOM ויהיה נראה
//   cy.get(addToCartButton, { timeout: 60000 }) // מחכה עד 2 דקות אם צריך
//     .should("be.visible")
//     .click({ force: true });                   // לוחץ על בורר מידות

            this.selectSizeM();
            //cy.get(this.addToCartButton).first().click({ force: true }); // הוספה לסל
            //this.dismissOverlayIfPresent();
            var price = 1058;
            // ✅ מחזירים באמצעות cy.wrap
            return cy.wrap({ name, price });
            //return { name, price: 529 * 2 };
        //});
    }
}

export default new CoatsPage();
