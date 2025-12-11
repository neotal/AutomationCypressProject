// cypress/e2e/utils/ShoppingUtils.js
export function writeShoppingSummary(itemNames, itemPrices, calculatedTotal, cartTotal) {
    const summary = {
        items: itemNames.map((name, i) => ({ name, price: itemPrices[i] })),
        calculatedTotal,
        cartTotal,
        result: Math.abs(calculatedTotal - cartTotal) < 0.01 ? "תקין – הסכומים תואמים ✔" : "שגוי – הסכומים לא תואמים ❌"
    };
    cy.writeFile("cypress/fixtures/shopping_summary.json", summary);
}
