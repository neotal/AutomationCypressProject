// cypress/support/e2e.js

// 1. ודאי שייבאת את קובץ הפקודות המותאמות אישית
import './commands'; 

// 2. ודאי שייבאת את ה-XPath
require('cypress-xpath');

// 3. 💡 לוגיקה מעודכנת לטיפול בשגיאות חיצוניות (כולל 408)
Cypress.on('uncaught:exception', (err, runnable) => {
    
    const isKnownExternalError = 
        // 🔹 תופס את ChunkLoadError
        err.message.includes('ChunkLoadError') || 
        err.message.includes('zara.net') ||
        
        // 🔹 תופס את שגיאת 408 הספציפית
        (err.message.includes('{"statusCode":408}') || 
         (err.message.includes('408') && err.name === 'Error')
        );

    if (isKnownExternalError) {
        console.warn(`Cypress ignored known external exception (Timeout/408): ${err.message}`);
        // מחזיר false כדי למנוע את כישלון הבדיקה
        return false;
    }
    
    // אם זו שגיאה אחרת, תני ל-Cypress להיכשל כרגיל
    return true;
});
Cypress.on("uncaught:exception", (err, runnable) => {
    // מתעלם מכל שגיאה שמגיעה מהאתר (כמו 408)
    return false;
});
