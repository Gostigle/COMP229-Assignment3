describe("Portfolio E2E Testing", () => {

  it("Displays the home page", () => {
    cy.visit("http://localhost:5173");

    cy.contains("Welcome to My Portfolio")
      .should("be.visible");
  });

  it("Opens the Sign In page", () => {
    cy.visit("http://localhost:5173");

    cy.contains(/sign in/i).click();

    cy.get('input[type="password"]')
      .should("be.visible");
  });

});