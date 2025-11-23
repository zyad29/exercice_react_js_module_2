const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // adapter au chemin où se trouve le spec
    specPattern: 'cypress/e2e/**/*.js',
    baseUrl: 'http://localhost:3000',
    supportFile: false
  }
})