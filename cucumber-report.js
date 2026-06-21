const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "cypress/reports/cucumber",
  reportPath: "cypress/reports/cucumber-html",
  metadata: {
    browser: {
      name: "chrome",
      version: "latest",
    },
    device: "Local machine",
    platform: {
      name: "Windows / WSL",
    },
  },
});