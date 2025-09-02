

describe('My First Test', () => {
  it('verify title-positive', () => {
  cy.visit("https://opensource-demo.orangehrmlive.com/")
  cy.url().should('include', 'orangehrmlive.com') // Ensure URL is correct
  cy.title().should('eq', 'OrangeHRM')
})


    it('verify title-Nagive test', () => {
    cy.visit("https://opensource-demo.orangehrmlive.com/")
    cy.title().should('eq','OrangeHRM123')
  })

})
