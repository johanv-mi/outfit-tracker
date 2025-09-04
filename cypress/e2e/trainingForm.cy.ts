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
        temperature: 20,
      },
    }).as("getWeather");

    cy.reload();
    cy.wait("@getWeather");

    cy.get("select[name=weather]").should("have.value", "sunny");
    cy.get("input[name=temperature]").should("have.value", "20");

    cy.get("select[name=weather]").select("rainy");
    cy.get("input[name=temperature]")
      .invoke("val", "")
      .type("18", { delay: 50 });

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

    cy.intercept("GET", "/api/weather*", {
      statusCode: 500,
    }).as("getWeatherFail");

    cy.visit("/");
    cy.wait("@getWeatherFail");

    cy.get("select[name=weather]").should("have.value", "");
    cy.get("input[name=temperature]").should("have.value", "20");
  });

  it("shows an error if temperature is out of range", () => {
    cy.get("input[name=date]").clear().type("2025-09-03");
    cy.get("select[name=weather]").select("sunny");
    cy.get("input[name=temperature]").clear().type("-999");
    cy.get("input[name=helmet]").type("Kask Protone");

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Failed to save session");
    });
  });

  it("shows an error if helmet is empty", () => {
    cy.get("input[name=date]").clear().type("2025-09-03");
    cy.get("select[name=weather]").select("cloudy");
    cy.get("input[name=temperature]").clear().type("18");
    cy.get("input[name=helmet]").clear();

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Failed to save session");
    });
  });

  it("shows an error if notes are too long", () => {
    cy.get("input[name=date]").clear().type("2025-09-03");
    cy.get("select[name=weather]").select("rainy");
    cy.get("input[name=temperature]").clear().type("15");
    cy.get("input[name=helmet]").type("Giro Aether");
    cy.get("textarea[name=notes]").type("a".repeat(600));

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Failed to save session");
    });
  });
});
