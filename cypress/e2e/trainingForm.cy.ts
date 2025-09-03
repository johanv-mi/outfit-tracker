describe("Training App with Weather API", () => {
  beforeEach(() => {
    cy.task("reseed");
    cy.visit("/");
  });

  it("auto-fills weather from the API and allows saving the session", () => {
    cy.intercept("GET", "/api/weather*", {
      statusCode: 200,
      body: {
        weather: "sunny",
        temperature: 22,
      },
    }).as("getWeather");

    cy.reload();
    cy.wait("@getWeather");

    cy.get("select[name=weather]").should("have.value", "sunny");
    cy.get("input[name=temperature]").should("have.value", "22");

    cy.get("select[name=weather]").select("rainy");
    cy.get("input[name=temperature]").clear().type("18");

    cy.get("input[name=date]").clear().type("2025-09-02");
    cy.get("input[name=helmet]").type("Kask Protone");
    cy.get("textarea[name=notes]").type("Got soaked but stayed warm");

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    cy.contains("View Sessions").click();
    cy.contains("Sep 2, 2025").should("exist");
    cy.contains("rainy - 18°C").should("exist");
    cy.contains("Got soaked but stayed warm").should("exist");
  });

  it("falls back to defaults when weather API fails", () => {
    cy.intercept("GET", "/api/weather*", {
      statusCode: 500,
    });

    cy.reload();

    cy.get("select[name=weather]").should("have.value", "");
    cy.get("input[name=temperature]").should("have.value", "20");
  });
});
