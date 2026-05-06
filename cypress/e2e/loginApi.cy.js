describe("Login API Test", () => {
  it("should login successfully", () => {
    cy.request("POST", "/api/login", {
      username: "test",
      password: "1234"
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
    });
  });
});
