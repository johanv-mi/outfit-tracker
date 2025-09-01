describe("Training App", () => {
  beforeEach(() => {
    cy.task("reseed");
    cy.visit("/");
  });

  it("submits a new session through the form", () => {
    cy.get("input[name=date]").clear().type("2025-09-01");
    cy.get("select[name=weather]").select("sunny");
    cy.get("input[name=temperature]").clear().type("25");
    cy.get("input[name=helmet]").type("Giro Aether");
    cy.get("textarea[name=notes]").type("Feeling strong today!");

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });
  });

  it("shows seeded sessions in the sessions tab", () => {
    cy.contains("View Sessions").click();

    cy.contains("Seeded session for testing").should("exist");
    cy.contains("Another seeded session").should("exist");
  });
});
