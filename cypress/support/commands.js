Cypress.Commands.add("safeVisit", (url) => {
  // מנטרל שגיאות JS
  Cypress.on("uncaught:exception", () => false);

  // בקר בדף
  cy.visit(url, { failOnStatusCode: false });

  // מחכה שה־DOM יהיה קיים
  cy.get("body", { timeout: 60000 }).should("exist");

  // מחכה שהאלמנטים של המוצרים יופיעו
  cy.get("li.product-grid-product", { timeout: 120000 }).should("exist");
});

// cypress/support/commands.js

// Cypress.Commands.add("visitWithoutWaitingLoad", (url) => {
//     // 1. הגדרת התעלמות משגיאות JS (שכבר קיימת)
//     Cypress.on("uncaught:exception", () => false);

//     // 2. 🛑 שימוש ב-cy.visit עם עקיפת ה-load event (הפתרון הנכון)
//     cy.visit(url, {
//         failOnStatusCode: false,
//         timeout: 180000, // זמן המתנה ארוך
//         onBeforeLoad: (win) => {
//             // עקיפת בעיית ה-load event על ידי הפעלת ה-Listener באופן יזום
//             const originalAdd = win.addEventListener.bind(win);
//             win.addEventListener = function (type, listener, opts) {
//                 if (type === "load" || type === "DOMContentLoaded") {
//                     // מפעיל את הטעינה לאחר השהייה קצרה כדי לרמות את Cypress
//                     setTimeout(() => {
//                         try { listener(); } catch (e) {}
//                     }, 50);
//                 } else {
//                     return originalAdd(type, listener, opts);
//                 }
//             };
//         }
//     });

     //3. המתנה שה-DOM המלא יהיה קיים (שלב זה יהיה מהיר יותר לאחר העקיפה)
//    cy.get("section.product-groups", { timeout: 30000 }).should("exist");
// });

// cypress/support/commands.js

Cypress.Commands.add("visitWithoutWaitingLoad", (url) => {
    // 1. הגדרת התעלמות משגיאות JS (דרך e2e.js)
    
    // 2. cy.visit רגיל עם timeout ארוך
    cy.visit(url, {
        failOnStatusCode: false,
        timeout: 180000,
    });
});
// פונקציה כללית ללחיצה על הפריט הראשון ברשימת המוצרים
Cypress.Commands.add("clickFirstProduct", (selector) => {
  function scrollAndFind(retries = 0) {
    cy.get("body").then(($body) => {
      if ($body.find(selector).length) {
        cy.get(selector)
          .first()
          .scrollIntoView({ block: "center" })
          .click({ force: true });
      } else if (retries < 10) {
        cy.scrollTo(0, 400);
        cy.wait(500); // נותן זמן ל־lazy load
        scrollAndFind(retries + 1);
      } else {
        throw new Error("לא נמצא הפריט אחרי scrolls");
      }
    });
  }

  scrollAndFind();
});
Cypress.Commands.add("safeVisitAndClick", (url, selector) => {
  // אל תכשל בגלל JS errors באתר
  Cypress.on("uncaught:exception", () => false);

  // מבצע fetch כדי להביא את הדף בלי לחכות ל-load
  cy.window({ log: false }).then((win) => {
    return win.fetch(url)
      .then(response => response.text())
      .then(html => {
        // Inject את ה־HTML ל־body
        win.document.open();
        win.document.write(html);
        win.document.close();
      });
  });

  // חכה שה-DOM יטען
  cy.get("body", { timeout: 30000 }).should("exist");

  // גלול ולחץ על האלמנט כשהוא מופיע
  const scrollAndClick = (retries = 0) => {
    cy.get("body").then(($body) => {
      if ($body.find(selector).length > 0) {
        cy.get(selector)
          .first()
          .scrollIntoView({ block: "center" })
          .click({ force: true });
      } else if (retries < 10) {
        cy.scrollTo(0, 400);
        cy.wait(500);
        scrollAndClick(retries + 1);
      } else {
        throw new Error(`לא נמצא האלמנט ${selector} אחרי ${retries} גלילות`);
      }
    });
  };

  scrollAndClick();
});
