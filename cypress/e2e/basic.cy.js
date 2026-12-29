describe('home page', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('shows the page heading and intro text', () => {
    cy.get('h1').should('be.visible').and('contain', 'Quickstart Template')
    cy.get('h2').should('contain', 'This is a bare-bones Hugo project')
  })

  it('shows the banner image', () => {
    cy.get('.logo img').should('be.visible').and('have.attr', 'alt', 'netlify + hugo banner')
  })
})
