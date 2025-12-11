/// <reference types="cypress" />

import DressesPage from "../support/pages/DressesPage";
import CoatsPage from "../support/pages/CoatsPage";
import KnitwearPage from "../support/pages/KnitwearPage";
import CheckoutPage from "../support/pages/CheckoutPage";
import ShoppingCartPage from "../support/pages/ShoppingCartPage";
import  ShirtPage from "../support/pages/ShirtPage";
import "../support/e2e.js";
import "../support/commands.js";




// הערה: קובץ ExcelUtils אינו חלק מהקוד הנתמך ב-Cypress באופן ישיר בדפדפן.
// אם את צריכה כתיבה ל-Excel, יש להשתמש ב-cy.task() ובפונקציה של Node.js,
// אבל למטרת ההמרה אנחנו נתעלם ממנו בתוך הקוד של הבדיקה.

describe('Full Shopping Flow on ZARA', () => {

    // הגדרת משתנים
    const itemNames = [];
    const itemPrices = [];
    
    // הגדרת משתני בדיקה
    const firstName = "נעמי";
    const lastName = "טל";
    const address = " אחוזה 12 ";
    const additionalDetails = "קומה 6";
    const city = "רעננה";
    const email = "neomi@gmail.com";
    const phonePrefix = "972";
    const phone = "0521234567";

    // shopping.cy.js - בלוק before() מעודכן
before(() => {
    
    // 1. טוען את הדף בפעם הראשונה (משתמש ב-safeVisit)
//     cy.safeVisit("https://www.zara.com/il/");

//     // 2. מבצע את הניקוי
//     // cy.clearCookies();
//     // cy.clearLocalStorage();
//     // cy.window().then((win) => {
//     //     win.sessionStorage.clear();
//     // });

//     // // 3. 🛑 הפתרון: במקום cy.reload() הנכשל, בצעי cy.safeVisit מחדש.
//     // // הפקודה הזו תבטיח שהטעינה המחודשת תעקוף את אירוע ה-load הבעייתי.
//     // cy.safeVisit("https://www.zara.com/il/"); // טוען מחדש ומשתמש בטכניקת העקיפה
// });
     cy.visit("https://www.zara.com/il/he/%D7%A9%D7%9E%D7%9C%D7%AA-%D7%A1%D7%90%D7%98%D7%9F-%D7%A2%D7%9D-%D7%9B%D7%AA%D7%A4%D7%99%D7%95%D7%AA-p04772124.html?v1=495669449&v2=2420896");
 cy.wait(5000); // מחכה שהדף יטען במלואו
 
    });


    it('Should complete a full shopping transaction and run the shirt flow', () => {
        
        // -------- הוספת הפריטים לסל (Promise Chain) --------
        
        // Cypress מחייב שימוש בשרשרת Promise/Then כדי לשמור על סדר הפעולות הא-סינכרוניות.
        
        DressesPage.addDressToCart().then(dress => {
            itemNames.push(dress.key);
            itemPrices.push(dress.value);
            return CoatsPage.addCoatToCart();
        }).then(coat => {
            itemNames.push(coat.key);
            itemPrices.push(coat.value);
            return KnitwearPage.addKnitToCart();
        }).then(knit => {
            itemNames.push(knit.key);
            itemPrices.push(knit.value);
        })
        .then(() => {
            
            // -------- סיכום ובדיקת הסל --------
            let calculatedTotal = itemPrices.reduce((sum, price) => sum + price, 0);
            cy.log(`Calculated Total = ${calculatedTotal}`);
            
            return ShoppingCartPage.getCartTotal().then(cartTotal => {
                cy.log(`Cart Total From Website = ${cartTotal}`);
                
                // בדיקת השוויון (עם טולרנס קטן בגלל מעוגלים)
                expect(cartTotal).to.be.closeTo(calculatedTotal, 0.5); 
                
                // הערה: כאן ניתן להפעיל cy.task() כדי לכתוב ל-Excel, אם הוגדר.
            });
            
        }).then(() => {
            
            // -------- מעבר למסך פרטי משלוח וטיפול בפרטים --------
            ShoppingCartPage.proceedToCheckout();

            CheckoutPage.fillFirstName(firstName);
            CheckoutPage.fillLastName(lastName);
            CheckoutPage.fillAddress(address);
            CheckoutPage.fillAdditionalDetails(additionalDetails);
            CheckoutPage.fillCity(city);
            CheckoutPage.fillEmail(email);
            CheckoutPage.fillPhonePrefix(phonePrefix);
            CheckoutPage.fillPhone(phone);
            
            // -------- בדיקות לוגיקה מקומיות (לא חלק מ-Cypress) --------
            if(firstName.length < 2 || firstName.length > 20)
                cy.log(`First name length invalid: ${firstName.length}`);

            if(lastName.length < 2 || lastName.length > 20)
                cy.log(`Last name length invalid: ${lastName.length}`);

            // וכו'.. בדיקות אלו צריכות לעבור לבדיקות קדמיות (Assertion) ב-Cypress
            // או להישאר כבדיקות לוגיקה בתוך הקוד, אך הן לא רצות על ה-UI

            // -------- בדיקות שגיאות מהאתר (Assertions) --------
            
            // ב-Cypress אנחנו מצפים לטקסט השגיאה
            CheckoutPage.getFirstNameError().should('not.exist'); // אם אין שגיאה
            // או:
            // CheckoutPage.getFirstNameError().should('eq', 'הודעת שגיאה צפויה'); 
            
            // כיוון שהקוד המקורי רק מדפיס, נשתמש ב-then כדי להדפיס גם ב-Cypress
            CheckoutPage.getFirstNameError().then(error => cy.log(`First name error = ${error || 'None'}`));
            CheckoutPage.getLastNameError().then(error => cy.log(`Last name error = ${error || 'None'}`));
            CheckoutPage.getAddressError().then(error => cy.log(`Address error = ${error || 'None'}`));
            CheckoutPage.getAdditionalDetailsError().then(error => cy.log(`Additional details error = ${error || 'None'}`));
            CheckoutPage.getEmailError().then(error => cy.log(`Email error = ${error || 'None'}`));
            CheckoutPage.getCityError().then(error => cy.log(`City error = ${error || 'None'}`));
            CheckoutPage.getPhonePrefixError().then(error => cy.log(`Prefix error = ${error || 'None'}`));
            CheckoutPage.getPhoneError().then(error => cy.log(`Phone error = ${error || 'None'}`));
            
        }).then(() => {
            
            // ⭐️ מפעיל את ה-FLOW של החולצות ⭐️
            ShirtPage.shirtsFlow();
        });

    });

});