// cypress/e2e/pages/ShirtPage.js
class ShirtPage {
    constructor() {
        this.logoZara = "#theme-app > div > div > header > div.layout-header-logo.layout-header-std__logo > a";
        this.shirtsUrl = "https://www.zara.com/il/he/woman-shirts-l1217.html?v1=2420369";
        this.shirtsImages = "#main div.product-groups img";
    }

    clickLogo() {
        cy.get(this.logoZara).click({ force: true });
    }

    goToShirts() {
        cy.safeVisit(this.shirtsUrl);
        //cy.get("section.product-grid").should("exist");
        cy.log("✔ נכנסנו לקטגוריית חולצות");

    }

    clickFilter() {
        cy.get(this.shirtsImages).first().invoke("attr", "src").then((beforeSrc) => {
            cy.contains("לבנים").scrollIntoView({ block: "center" }).click({ force: true });
            cy.get(this.shirtsImages).first().should(($img) => {
                const afterSrc = $img.attr("src");
                expect(afterSrc).not.to.eq(beforeSrc);
            });
        });
    }

    shirtsFlow() {
        this.clickLogo();
        this.goToShirts();
        cy.screenshot("beforeFilter");
        this.clickFilter();
        cy.screenshot("afterFilter");
    }
}

export default new ShirtPage();
