const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://multyfi.com',
    specPattern: 'cypress/e2e/**/*.spec.js',
    supportFile: 'cypress/support/commands.js',
    video: false,
    defaultCommandTimeout: 10000,
    retries: { runMode: 1, openMode: 0 }
  }
})
