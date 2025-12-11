// cypress/e2e/pages/CheckoutPage.js
class CheckoutPage {
    constructor() {
        this.firstNameField = "input[name='firstName']";
        this.lastNameField = "input[name='lastName']";
        this.addressField = "input[name='addressLines[0]']";
        this.additionalDetailsField = "input[name='addressLines[1]']";
        this.cityField = "input[name='city']";
        this.phonePrefixField = "input[name='phones[0].countryCode']";
        this.phoneField = "input[name='phones[0].subscriberNumber']";
        this.emailField = "input[name='email']";
        this.continueButton = "#address-form > div.form__footer > div > section > div > div.layout-shop-footer__continue > button";
    }

    fillField(selector, value) {
        cy.get(selector).clear({ force: true }).type(value, { force: true });
    }

    fillFirstName(firstName) { this.fillField(this.firstNameField, firstName); }
    fillLastName(lastName) { this.fillField(this.lastNameField, lastName); }
    fillAddress(address) { this.fillField(this.addressField, address); }
    fillAdditionalDetails(details) { this.fillField(this.additionalDetailsField, details); }
    fillCity(cityName) {
        cy.get(this.cityField).click({ force: true }).clear({ force: true }).type(cityName, { force: true });
        cy.get("ul[id^='downshift'] > li").first().click({ force: true });
    }
    fillEmail(email) { this.fillField(this.emailField, email); }
    fillPhonePrefix(prefix) { this.fillField(this.phonePrefixField, prefix); }
    fillPhone(phone) { this.fillField(this.phoneField, phone); }

    clickContinue() { cy.get(this.continueButton).click({ force: true }); }

    getErrorFor(fieldSelector) {
        return cy.get(fieldSelector).parent().find("span[aria-live='polite']").invoke("text");
    }

    getFirstNameError() { return this.getErrorFor(this.firstNameField); }
    getLastNameError() { return this.getErrorFor(this.lastNameField); }
    getAddressError() { return this.getErrorFor(this.addressField); }
    getAdditionalDetailsError() { return this.getErrorFor(this.additionalDetailsField); }
    getEmailError() { return this.getErrorFor(this.emailField); }
    getCityError() { return this.getErrorFor(this.cityField); }
    getPhonePrefixError() { return this.getErrorFor(this.phonePrefixField); }
    getPhoneError() { return this.getErrorFor(this.phoneField); }
}

export default  new CheckoutPage();
