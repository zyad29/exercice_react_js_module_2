describe('Logout flow', () => {
  it('logs in then logs out (Déconnexion must disappear)', () => {
    // si vous mettez baseUrl dans cypress.config.js vous pouvez utiliser cy.visit('/login')
    cy.visit('http://localhost:3000/login')

    cy.get('#login').type('MONLOGIN')
    cy.get('#password').type('MONPASSWORD')
    cy.get('button[type="submit"]').click()

    cy.location('pathname', { timeout: 5000 }).should('eq', '/')

    cy.contains('Déconnexion').should('be.visible').click()
    cy.contains('Déconnexion').should('not.exist')
  })
})