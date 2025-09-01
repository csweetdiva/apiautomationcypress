describe("Reqres API Tests", () => {
  const API_KEY = Cypress.env("REQRES_API_KEY") || null;

  const authHeaders = API_KEY
    ? { "x-api-key": "reqres-free-v1" }
    : {};

  it("GET - List Users", () => {
    cy.request("/users?page=2").then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("data");
    });
  });

  it("GET - Single User", () => {
    cy.request("/users/2").then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.data).to.have.property("id", 2);
    });
  });

  it("POST - Create User", () => {
    cy.request({
      method: "POST",
      url: "/users",
      failOnStatusCode: false,
      headers: authHeaders,
      body: { name: "morpheus", job: "leader" },
    }).then((res) => {
      if (API_KEY) {
        expect(res.status).to.eq(201);
        expect(res.body).to.have.property("id");
      } else {
        expect(res.status).to.eq(401);
      }
    });
  });

  it("PUT - Update User", () => {
    cy.request({
      method: "PUT",
      url: "/users/2",
      failOnStatusCode: false,
      headers: authHeaders,
      body: { name: "morpheus", job: "zion resident" },
    }).then((res) => {
      if (API_KEY) {
        expect(res.status).to.eq(200);
      } else {
        expect(res.status).to.eq(401);
      }
    });
  });

  it("PATCH - Update User", () => {
    cy.request({
      method: "PATCH",
      url: "/users/2",
      failOnStatusCode: false,
      headers: authHeaders,
      body: { job: "zion leader" },
    }).then((res) => {
      if (API_KEY) {
        expect(res.status).to.eq(200);
      } else {
        expect(res.status).to.eq(401);
      }
    });
  });

  it("DELETE - User", () => {
    cy.request({
      method: "DELETE",
      url: "/users/2",
      failOnStatusCode: false,
      headers: authHeaders,
    }).then((res) => {
      if (API_KEY) {
        expect(res.status).to.eq(204);
      } else {
        expect(res.status).to.eq(401);
      }
    });
  });

  it("POST - Login", () => {
    cy.request({
      method: "POST",
      url: "/login",
      failOnStatusCode: false,
      headers: authHeaders,
      body: { email: "eve.holt@reqres.in", password: "cityslicka" },
    }).then((res) => {
      if (API_KEY) {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property("token");
      } else {
        expect(res.status).to.eq(401);
      }
    });
  });
});
