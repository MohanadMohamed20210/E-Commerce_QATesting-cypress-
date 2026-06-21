/// <reference types="cypress" />

export class Login {
    constructor(fixureObj) {
        this.fixureObj = fixureObj;
        this.showLoginLocator = "#showLogin";
        this.loginEmailLocator = "#loginEmail";
        this.loginPasswordLocator = "#loginPassword";
        this.loginFormLocator = "#loginForm";
        this.loginButtonString = "Login";
        this.loginEmailErr = "#loginEmailError";
        this.loginEmailErrString = "Email is required";
        this.loginPasswordErrString = "Password is required";
        this.loginPasswordErr = "#loginPasswordError";
        this.loginSucessEvidenceString = "Pick products, test filters, and validate the full cart flow.";
    }

    postiveLogin() {
        cy.get(this.showLoginLocator).click();
        cy.get(this.loginEmailLocator).clear().type(this.fixureObj.email);
        cy.get(this.loginPasswordLocator).clear().type(this.fixureObj.password);

        cy.get('#loginForm > button').click();

        cy.contains(this.loginSucessEvidenceString)
            .should("be.visible");
    }

    negativeLogin() {
        cy.get(this.showLoginLocator).click();

        cy.get(this.loginEmailLocator).clear();
        cy.get(this.loginPasswordLocator).clear();

        cy.get('#loginForm > button').click();

        cy.get(this.loginEmailErr)
            .should("be.visible")
            .and("contain.text", this.loginEmailErrString);
        cy.get(this.loginPasswordErr)
            .should("be.visible")
            .and("contain.text", this.loginPasswordErrString);
    }
}