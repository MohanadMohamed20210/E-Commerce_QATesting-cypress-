const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");

const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
const Papa = require("papaparse");
const XLSX = require("xlsx");
const cypress = require("cypress");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter",

  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    charts: true,
    reportPageTitle: "Cypress Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    overwrite: false,
    html: true,
    json: true,
  },

  video: true,
  videosFolder: 'cypress/reports/vedios/',
  screenshotOnRunFailure: true,
  screenshotsFolder: "cypress/reports/screenshots/",

  e2e: {
    specPattern: [
      "cypress/integration/*.js",
      "cypress/integration/*.feature",
    ],

    async setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);

      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      on("task", {
        async queryDb({ query, values = [] }) {
          const connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "mohanad",
            password: "mohanad",
            database: "qa_practice_platform",
          });

          const [rows] = await connection.execute(query, values);
          await connection.end();

          return rows;
        },

        readCsv(filePath) {
          const absolutePath = path.resolve(filePath);
          const csvFile = fs.readFileSync(absolutePath, "utf8");

          return Papa.parse(csvFile, {
            header: true,
            skipEmptyLines: true,
          }).data;
        },

        readExcel({ filePath, sheetName }) {
          const absolutePath = path.resolve(filePath);
          const workbook = XLSX.readFile(absolutePath);
          const sheet =
            workbook.Sheets[sheetName || workbook.SheetNames[0]];

          return XLSX.utils.sheet_to_json(sheet);
        },
      });

      return config;
    },
  },
});