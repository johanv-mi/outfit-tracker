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

  it("validates form errors, then successfully saves a session", () => {
    // Stubbar väder-API:et
    cy.intercept("GET", "/api/weather*", {
      statusCode: 200,
      body: {
        weather: "sunny",
        temperature: 20,
      },
    }).as("getWeather");

    cy.reload();
    cy.wait("@getWeather");

    // Kollar att API:et har laddats in
    cy.get("select[name=weather]").should("have.value", "sunny");
    cy.get("input[name=temperature]").should("have.value", "20");

    // Fyller i formuläret med felaktig data
    cy.get("input[name=date]").clear().type("2025-09-04");
    cy.get("select[name=weather]").select("rainy");

    // För kallt
    cy.get("input[name=temperature]").clear().type("-999");

    // För få bokstäver
    cy.get("input[name=helmet]").clear().type("K");

    // Fyller i de andra rutorna
    cy.get("input[name=jacket]").type("Gore-Tex Jacket");
    cy.get("input[name=shoes]").type("Specialized S-Works");

    // För lång "notes"
    const longNotes = "a".repeat(501);
    cy.get("textarea[name=notes]").type(longNotes);

    // Försöker att spara
    cy.contains("Save Session").click();

    // Kollar att rätt rutor har felmeddelanden och rätt styling
    cy.get("p.text-red-700").should("contain", "Temperature too low");
    cy.get("p.text-red-700").should("contain", "Helmet name too short");
    cy.get("p.text-red-700").should("contain", "Notes too long");

    cy.get("input[name=temperature]").should("have.class", "border-red-500");
    cy.get("input[name=helmet]").should("have.class", "border-red-500");
    cy.get("textarea[name=notes]").should("have.class", "border-red-500");

    // Fyller i med rätt data
    cy.get("input[name=temperature]").invoke("val", "").type("15");

    cy.get("input[name=helmet]").clear().type("Kask Protone");

    cy.get("textarea[name=notes]")
      .clear()
      .type(
        "Perfect gear combination for rainy weather. Stayed completely dry and comfortable throughout the ride."
      );

    // Kollar så att de röda rutorna är borta
    cy.get("input[name=temperature]").should(
      "not.have.class",
      "border-red-500"
    );
    cy.get("input[name=helmet]").should("not.have.class", "border-red-500");
    cy.get("textarea[name=notes]").should("not.have.class", "border-red-500");

    // Sparar
    cy.contains("Save Session").click();

    // Kollar efter success toast
    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    // Väntar på en reset
    cy.wait(500);

    // Kollar att formuläret har tömts
    cy.get("input[name=date]").should(
      "have.value",
      new Date().toISOString().split("T")[0]
    );
    cy.get("select[name=weather]").should("have.value", "");
    cy.get("input[name=temperature]").should("have.value", "20");
    cy.get("input[name=helmet]").should("have.value", "");
    cy.get("textarea[name=notes]").should("have.value", "");

    // Går till sparade sessions
    cy.contains("View Sessions").click();

    // Kollar att den sparade träningen är inlagd
    cy.contains("Sep 4, 2025").should("exist");
    cy.contains("🌧️ rainy - 15°C").should("exist");
    cy.contains("Kask Protone").should("exist");
    cy.contains("Gore-Tex Jacket").should("exist");
    cy.contains("Specialized S-Works").should("exist");
    cy.contains("Perfect gear combination for rainy weather").should("exist");

    // Kollar att det finns två seedade plus en nytillagd träning
    cy.contains("3 sessions logged").should("exist");

    // For loop för att ta bort alla sparade träningar
    for (let i = 0; i < 3; i++) {
      cy.contains("Delete").click();
      cy.on("window:confirm", () => true);
      cy.wait(1000);
    }

    // Kollar att det är tomt genom att leta efter texten nedan
    cy.contains("No training sessions logged yet").should("exist");
    cy.contains("Start by logging your first session!").should("exist");
  });

  it("handles weather API failure gracefully", () => {
    cy.intercept("GET", "/api/weather*", {
      statusCode: 500,
    }).as("getWeatherFail");

    cy.visit("/");
    cy.wait("@getWeatherFail");

    cy.get("select[name=weather]").should("have.value", "");
    cy.get("input[name=temperature]").should("have.value", "20");

    cy.get("input[name=date]").clear().type("2025-09-05");
    cy.get("select[name=weather]").select("sunny");
    cy.get("input[name=temperature]").clear().type("25");
    cy.get("input[name=helmet]").type("Giro Aether");
    cy.get("textarea[name=notes]").type("API was down but form still works");

    cy.contains("Save Session").click();

    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });
  });

  it("validates all required fields", () => {
    cy.get("input[name=date]").clear();
    cy.get("select[name=weather]").select("Select weather");
    cy.get("input[name=temperature]").clear();
    cy.get("input[name=helmet]").clear();

    cy.contains("Save Session").click();

    cy.get("input[name=date]:invalid").should("exist");
    cy.get("select[name=weather]:invalid").should("exist");
  });
});
