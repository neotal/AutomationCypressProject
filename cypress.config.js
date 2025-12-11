const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.zara.com',
    specPattern: 'cypress/e2e/**/*.spec.js',
    //supportFile: 'cypress/support/e2e.js', // נקודת כניסה ל-support
    screenshotsFolder: 'cypress/outputs/screenshots',
    videosFolder: 'cypress/outputs/videos',
    pageLoadTimeout: 60000,
    video: false, // ניתן להפעיל אם רוצים הקלטות וידאו
    defaultCommandTimeout: 10000,
    chromeWebSecurity: false,
    screenshotOnRunFailure: false,
experimentalModifyObstructiveCode: true,
    // pageLoadTimeout: 60000,
    setupNodeEvents(on, config) {
      // כאן ניתן להוסיף listeners מותאמים
      // למשל שמירת קובץ JSON אחרי כל טסט
      on('after:spec', (spec, results) => {
        if (results && results.stats) {
          console.log(`✔ Finished spec: ${spec.name}`);
        }
      });
    },
  },
});
