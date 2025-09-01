const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://reqres.in/api",
    supportFile: "cypress/support/e2e.js"
  }
});
