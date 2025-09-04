describe("Training App with Weather API", () => {
  beforeEach(() => {
    cy.task("reseed");

    cy.intercept("GET", "/api/weather*", {
      statusCode: 200,
      body: { weather: "sunny", temperature: 20 },
    }).as("getWeather");

    cy.visit("/");
    cy.wait("@getWeather");
  });

  it("auto-fills weather, saves a session, and handles API failure gracefully", () => {
    cy.get("[data-cy=weather-select]").should("have.value", "sunny");
    cy.get("[data-cy=temperature-input]").should("have.value", "20");

    cy.get("[data-cy=weather-select]").select("rainy");
    cy.get("[data-cy=temperature-input]").invoke("val", "").type("18");
    cy.get("[data-cy=date-input]").clear().type("2025-09-02");
    cy.get("[data-cy=helmet-input]").type("Kask Protone");
    cy.get("[data-cy=notes-textarea]").type("Got soaked but stayed warm");

    cy.get("[data-cy=save-button]").click();
    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    cy.get("[data-cy=view-sessions]").click();
    cy.contains("Sep 2, 2025").should("exist");
    cy.contains("🌧️ rainy - 18°C").should("exist");
    cy.contains("Got soaked but stayed warm").should("exist");

    cy.intercept("GET", "/api/weather*", { statusCode: 500 }).as(
      "getWeatherFail"
    );
    cy.visit("/");
    cy.wait("@getWeatherFail");

    cy.get("[data-cy=weather-select]").should("have.value", "");
    cy.get("[data-cy=temperature-input]").should("have.value", "20");
  });

  it("shows errors for invalid form values and allows correction", () => {
    cy.get("[data-cy=date-input]").clear().type("2025-09-04");
    cy.get("[data-cy=weather-select]").select("rainy");
    cy.get("[data-cy=temperature-input]").clear().type("-999");
    cy.get("[data-cy=helmet-input]").clear().type("K");
    cy.get("[data-cy=jacket-input]").type("Gore-Tex Jacket");
    cy.get("[data-cy=shoes-input]").type("Specialized S-Works");
    cy.get("[data-cy=notes-textarea]").type("a".repeat(501));

    cy.get("[data-cy=save-button]").click();

    cy.get("[data-cy=temperature-error]").should(
      "contain",
      "Temperature too low"
    );
    cy.get("[data-cy=helmet-error]").should("contain", "Helmet name too short");
    cy.get("[data-cy=notes-error]").should("contain", "Notes too long");

    cy.get("[data-cy=temperature-input]").should(
      "have.class",
      "border-red-500"
    );
    cy.get("[data-cy=helmet-input]").should("have.class", "border-red-500");
    cy.get("[data-cy=notes-textarea]").should("have.class", "border-red-500");

    cy.get("[data-cy=temperature-input]").invoke("val", "").type("15");
    cy.get("[data-cy=helmet-input]").clear().type("Kask Protone");
    cy.get("[data-cy=notes-textarea]")
      .clear()
      .type(
        "Perfect gear combination for rainy weather. Stayed completely dry and comfortable throughout the ride."
      );

    cy.get("[data-cy=temperature-input]").should(
      "not.have.class",
      "border-red-500"
    );
    cy.get("[data-cy=helmet-input]").should("not.have.class", "border-red-500");
    cy.get("[data-cy=notes-textarea]").should(
      "not.have.class",
      "border-red-500"
    );

    cy.get("[data-cy=save-button]").click();
    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    cy.get("[data-cy=date-input]").should(
      "have.value",
      new Date().toISOString().split("T")[0]
    );
    cy.get("[data-cy=weather-select]").should("have.value", "");
    cy.get("[data-cy=temperature-input]").should("have.value", "20");
    cy.get("[data-cy=helmet-input]").should("have.value", "");
    cy.get("[data-cy=notes-textarea]").should("have.value", "");

    cy.get("[data-cy=view-sessions]").click();
    cy.contains("Sep 4, 2025").should("exist");
    cy.contains("🌧️ rainy - 15°C").should("exist");
    cy.contains("Kask Protone").should("exist");
    cy.contains("Gore-Tex Jacket").should("exist");
    cy.contains("Specialized S-Works").should("exist");
    cy.contains("Perfect gear combination for rainy weather").should("exist");

    cy.get("[data-cy=delete-button]").each(($btn) => {
      cy.wrap($btn).click();
      cy.on("window:confirm", () => true);
      cy.wrap($btn).should("not.exist");
    });

    cy.contains("No training sessions logged yet").should("exist");
    cy.contains("Start by logging your first session!").should("exist");
  });

  it("validates all required fields", () => {
    cy.get("[data-cy=date-input]").clear();
    cy.get("[data-cy=weather-select]").select("Select weather");
    cy.get("[data-cy=temperature-input]").clear();
    cy.get("[data-cy=helmet-input]").clear();

    cy.get("[data-cy=save-button]").click();

    cy.get("[data-cy=date-input]:invalid").should("exist");
    cy.get("[data-cy=weather-select]:invalid").should("exist");
  });
});
