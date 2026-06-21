/// <reference types='cypress' />

export class RegistrationPage {
    constructor(fixtureObj) {
        this.fixtureObj = fixtureObj;
        this.showRegistrationLocator = "#showRegister";
        this.registrationNameLocator = "#registerName";
        this.registrationEmailLocator = "#registerEmail";
        this.registrationPasswordLocator = "#registerPassword";
        this.registrationPhoneLocator = "#registerPhone";
        this.registrationCityLocator = "#registerCity";
        this.registrationAddressLocator = "#registerAddress";
        this.registrationBioLocator = "#registerBio";
        this.registrationButtonText = "Register";
        this.registerationSuccessEvidence = "#loginAlert";
        this.registerNameError = "#registerNameError";
        this.registerEmailError = "#registerEmailError";
        this.registerPasswordError = "#registerPasswordError";
    }

    postiveRegistration() {
        cy.get(this.showRegistrationLocator).click();
        cy.get(this.registrationNameLocator).type(this.fixtureObj.fullname);
        cy.get(this.registrationEmailLocator).type("test_" + Date.now() + "@gmail.com");
        cy.get(this.registrationPasswordLocator).type(this.fixtureObj.password);
        cy.get(this.registrationPhoneLocator).type(this.fixtureObj.phone);
        cy.get(this.registrationCityLocator).type(this.fixtureObj.city);
        cy.get(this.registrationAddressLocator).type(this.fixtureObj.address);
        cy.get(this.registrationBioLocator).type(this.fixtureObj.bio);

        cy.get("#registerForm").contains(this.registrationButtonText).click();

        cy.get(this.registerationSuccessEvidence)
            .should("be.visible")
            .and("contain.text", "Account created. You can login now.");
    }

    negativeRegistrationDoublicate() {
        cy.get(this.showRegistrationLocator).click();
        cy.get(this.registrationNameLocator).type(this.fixtureObj.fullname);
        cy.get(this.registrationEmailLocator).type(this.fixtureObj.email);
        cy.get(this.registrationPasswordLocator).type(this.fixtureObj.password);
        cy.get(this.registrationPhoneLocator).type(this.fixtureObj.phone);
        cy.get(this.registrationCityLocator).type(this.fixtureObj.city);
        cy.get(this.registrationAddressLocator).type(this.fixtureObj.address);
        cy.get(this.registrationBioLocator).type(this.fixtureObj.bio);

        cy.get("#registerForm").contains(this.registrationButtonText).click();

        cy.get(this.registerationSuccessEvidence)
            .should("be.visible")
            .and("contain.text", "Email already exists");
    }

    negativeRegistration() {
        cy.get(this.showRegistrationLocator).click();
        cy.get(this.registrationPhoneLocator).type(this.fixtureObj.phone);
        cy.get(this.registrationCityLocator).type(this.fixtureObj.city);
        cy.get(this.registrationAddressLocator).type(this.fixtureObj.address);
        cy.get(this.registrationBioLocator).type(this.fixtureObj.bio);

        cy.get("#registerForm").contains(this.registrationButtonText).click();

        cy.get(this.registerNameError)
            .should("be.visible")
            .and("contain.text", "Name is required");

        cy.get(this.registerEmailError)
            .should("be.visible")
            .and("contain.text", "Email is required");

        cy.get(this.registerPasswordError)
            .should("be.visible")
            .and("contain.text", "Password must be at least 6 characters");
    }
};