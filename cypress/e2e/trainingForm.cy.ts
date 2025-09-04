// describe("Training App with Weather API", () => {
//   beforeEach(() => {
//     cy.task("reseed");
//     cy.visit("/");
//   });

//   it("auto-fills weather from the API and allows saving the session", () => {
//     cy.intercept("GET", "/api/weather*", {
//       statusCode: 200,
//       body: {
//         weather: "sunny",
//         temperature: 20,
//       },
//     }).as("getWeather");

//     cy.reload();
//     cy.wait("@getWeather");

//     cy.get("select[name=weather]").should("have.value", "sunny");
//     cy.get("input[name=temperature]").should("have.value", "20");

//     cy.get("select[name=weather]").select("rainy");
//     cy.get("input[name=temperature]")
//       .invoke("val", "")
//       .type("18", { delay: 50 });

//     cy.get("input[name=date]").clear().type("2025-09-02");
//     cy.get("input[name=helmet]").type("Kask Protone");
//     cy.get("textarea[name=notes]").type("Got soaked but stayed warm");

//     cy.contains("Save Session").click();

//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Training session saved!");
//     });

//     cy.contains("View Sessions").click();
//     cy.contains("Sep 2, 2025").should("exist");
//     cy.contains("rainy - 18°C").should("exist");
//     cy.contains("Got soaked but stayed warm").should("exist");

//     cy.intercept("GET", "/api/weather*", {
//       statusCode: 500,
//     }).as("getWeatherFail");

//     cy.visit("/");
//     cy.wait("@getWeatherFail");

//     cy.get("select[name=weather]").should("have.value", "");
//     cy.get("input[name=temperature]").should("have.value", "20");
//   });

//   it("shows an error if temperature is out of range", () => {
//     cy.get("input[name=date]").clear().type("2025-09-03");
//     cy.get("select[name=weather]").select("sunny");
//     cy.get("input[name=temperature]").clear().type("-999");
//     cy.get("input[name=helmet]").type("Kask Protone");

//     cy.contains("Save Session").click();

//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Failed to save session");
//     });
//   });

//   it("shows an error if helmet is empty", () => {
//     cy.get("input[name=date]").clear().type("2025-09-03");
//     cy.get("select[name=weather]").select("cloudy");
//     cy.get("input[name=temperature]").clear().type("18");
//     cy.get("input[name=helmet]").clear();

//     cy.contains("Save Session").click();

//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Failed to save session");
//     });
//   });

//   it("shows an error if notes are too long", () => {
//     cy.get("input[name=date]").clear().type("2025-09-03");
//     cy.get("select[name=weather]").select("rainy");
//     cy.get("input[name=temperature]").clear().type("15");
//     cy.get("input[name=helmet]").type("Giro Aether");
//     cy.get("textarea[name=notes]").type("a".repeat(600));

//     cy.contains("Save Session").click();

//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Failed to save session");
//     });
//   });

//   it("validates form errors, then successfully saves a session", () => {
//     // Stubbar väder-API:et
//     cy.intercept("GET", "/api/weather*", {
//       statusCode: 200,
//       body: {
//         weather: "sunny",
//         temperature: 20,
//       },
//     }).as("getWeather");

//     cy.reload();
//     cy.wait("@getWeather");

//     // Kollar att API:et har laddats in
//     cy.get("select[name=weather]").should("have.value", "sunny");
//     cy.get("input[name=temperature]").should("have.value", "20");

//     // Fyller i formuläret med felaktig data
//     cy.get("input[name=date]").clear().type("2025-09-04");
//     cy.get("select[name=weather]").select("rainy");

//     // För kallt
//     cy.get("input[name=temperature]").clear().type("-999");

//     // För få bokstäver
//     cy.get("input[name=helmet]").clear().type("K");

//     // Fyller i de andra rutorna
//     cy.get("input[name=jacket]").type("Gore-Tex Jacket");
//     cy.get("input[name=shoes]").type("Specialized S-Works");

//     // För lång "notes"
//     const longNotes = "a".repeat(501);
//     cy.get("textarea[name=notes]").type(longNotes);

//     // Försöker att spara
//     cy.contains("Save Session").click();

//     // Kollar att rätt rutor har felmeddelanden och rätt styling
//     cy.get("p.text-red-700").should("contain", "Temperature too low");
//     cy.get("p.text-red-700").should("contain", "Helmet name too short");
//     cy.get("p.text-red-700").should("contain", "Notes too long");

//     cy.get("input[name=temperature]").should("have.class", "border-red-500");
//     cy.get("input[name=helmet]").should("have.class", "border-red-500");
//     cy.get("textarea[name=notes]").should("have.class", "border-red-500");

//     // Fyller i med rätt data
//     cy.get("input[name=temperature]").invoke("val", "").type("15");

//     cy.get("input[name=helmet]").clear().type("Kask Protone");

//     cy.get("textarea[name=notes]")
//       .clear()
//       .type(
//         "Perfect gear combination for rainy weather. Stayed completely dry and comfortable throughout the ride."
//       );

//     // Kollar så att de röda rutorna är borta
//     cy.get("input[name=temperature]").should(
//       "not.have.class",
//       "border-red-500"
//     );
//     cy.get("input[name=helmet]").should("not.have.class", "border-red-500");
//     cy.get("textarea[name=notes]").should("not.have.class", "border-red-500");

//     // Sparar
//     cy.contains("Save Session").click();

//     // Kollar efter success toast
//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Training session saved!");
//     });

//     // Väntar på en reset
//     cy.wait(500);

//     // Kollar att formuläret har tömts
//     cy.get("input[name=date]").should(
//       "have.value",
//       new Date().toISOString().split("T")[0]
//     );
//     cy.get("select[name=weather]").should("have.value", "");
//     cy.get("input[name=temperature]").should("have.value", "20");
//     cy.get("input[name=helmet]").should("have.value", "");
//     cy.get("textarea[name=notes]").should("have.value", "");

//     // Går till sparade sessions
//     cy.contains("View Sessions").click();

//     // Kollar att den sparade träningen är inlagd
//     cy.contains("Sep 4, 2025").should("exist");
//     cy.contains("🌧️ rainy - 15°C").should("exist");
//     cy.contains("Kask Protone").should("exist");
//     cy.contains("Gore-Tex Jacket").should("exist");
//     cy.contains("Specialized S-Works").should("exist");
//     cy.contains("Perfect gear combination for rainy weather").should("exist");

//     // Kollar att det finns två seedade plus en nytillagd träning
//     cy.contains("3 sessions logged").should("exist");

//     // For loop för att ta bort alla sparade träningar
//     for (let i = 0; i < 3; i++) {
//       cy.contains("Delete").click();
//       cy.on("window:confirm", () => true);
//       cy.wait(1000);
//     }

//     // Kollar att det är tomt genom att leta efter texten nedan
//     cy.contains("No training sessions logged yet").should("exist");
//     cy.contains("Start by logging your first session!").should("exist");
//   });

//   it("handles weather API failure gracefully", () => {
//     cy.intercept("GET", "/api/weather*", {
//       statusCode: 500,
//     }).as("getWeatherFail");

//     cy.visit("/");
//     cy.wait("@getWeatherFail");

//     cy.get("select[name=weather]").should("have.value", "");
//     cy.get("input[name=temperature]").should("have.value", "20");

//     cy.get("input[name=date]").clear().type("2025-09-05");
//     cy.get("select[name=weather]").select("sunny");
//     cy.get("input[name=temperature]").clear().type("25");
//     cy.get("input[name=helmet]").type("Giro Aether");
//     cy.get("textarea[name=notes]").type("API was down but form still works");

//     cy.contains("Save Session").click();

//     cy.on("window:alert", (txt) => {
//       expect(txt).to.include("Training session saved!");
//     });
//   });

//   it("validates all required fields", () => {
//     cy.get("input[name=date]").clear();
//     cy.get("select[name=weather]").select("Select weather");
//     cy.get("input[name=temperature]").clear();
//     cy.get("input[name=helmet]").clear();

//     cy.contains("Save Session").click();

//     cy.get("input[name=date]:invalid").should("exist");
//     cy.get("select[name=weather]:invalid").should("exist");
//   });
// });

describe("Training App with Weather API", () => {
  beforeEach(() => {
    cy.task("reseed");

    // Default stub for happy-path weather API
    cy.intercept("GET", "/api/weather*", {
      statusCode: 200,
      body: { weather: "sunny", temperature: 20 },
    }).as("getWeather");

    cy.visit("/");
    cy.wait("@getWeather");
  });

  it("auto-fills weather, saves a session, and handles API failure gracefully", () => {
    // Check default values from API
    cy.get("[data-cy=weather-select]").should("have.value", "sunny");
    cy.get("[data-cy=temperature-input]").should("have.value", "20");

    // Fill in the form
    cy.get("[data-cy=weather-select]").select("rainy");
    cy.get("[data-cy=temperature-input]").invoke("val", "").type("18");
    cy.get("[data-cy=date-input]").clear().type("2025-09-02");
    cy.get("[data-cy=helmet-input]").type("Kask Protone");
    cy.get("[data-cy=notes-textarea]").type("Got soaked but stayed warm");

    cy.get("[data-cy=save-button]").click();
    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    // Verify in session list
    cy.get("[data-cy=view-sessions]").click();
    cy.contains("Sep 2, 2025").should("exist");
    cy.contains("🌧️ rainy - 18°C").should("exist");
    cy.contains("Got soaked but stayed warm").should("exist");

    // Override weather API failure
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

    // Validation messages
    cy.get("[data-cy=temperature-error]").should(
      "contain",
      "Temperature too low"
    );
    cy.get("[data-cy=helmet-error]").should("contain", "Helmet name too short");
    cy.get("[data-cy=notes-error]").should("contain", "Notes too long");

    // Error styling
    cy.get("[data-cy=temperature-input]").should(
      "have.class",
      "border-red-500"
    );
    cy.get("[data-cy=helmet-input]").should("have.class", "border-red-500");
    cy.get("[data-cy=notes-textarea]").should("have.class", "border-red-500");

    // Correct values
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

    // Save successfully
    cy.get("[data-cy=save-button]").click();
    cy.on("window:alert", (txt) => {
      expect(txt).to.include("Training session saved!");
    });

    // Check form reset
    cy.get("[data-cy=date-input]").should(
      "have.value",
      new Date().toISOString().split("T")[0]
    );
    cy.get("[data-cy=weather-select]").should("have.value", "");
    cy.get("[data-cy=temperature-input]").should("have.value", "20");
    cy.get("[data-cy=helmet-input]").should("have.value", "");
    cy.get("[data-cy=notes-textarea]").should("have.value", "");

    // Verify session in list
    cy.get("[data-cy=view-sessions]").click();
    cy.contains("Sep 4, 2025").should("exist");
    cy.contains("🌧️ rainy - 15°C").should("exist");
    cy.contains("Kask Protone").should("exist");
    cy.contains("Gore-Tex Jacket").should("exist");
    cy.contains("Specialized S-Works").should("exist");
    cy.contains("Perfect gear combination for rainy weather").should("exist");

    // Delete all sessions
    cy.get("[data-cy=delete-button]").each(($btn) => {
      cy.wrap($btn).click();
      cy.on("window:confirm", () => true);
      cy.wait(500);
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
