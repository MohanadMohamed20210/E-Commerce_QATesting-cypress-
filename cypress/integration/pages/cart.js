/// <reference types="cypress"/>

export class Cart {
    constructor(fixtureObj) {
        this.fixtureObj = fixtureObj;
        this.searchResultLocator = "article";

        this.cartLocator = "#mainNav a[href='/cart.html']"
        this.cartEvidence = "article div strong";
    }

    postiveAddToCart(productString) {
        cy.get(this.searchResultLocator)
            .contains(productString)
            .parent()
            .find("button")
            .click();
        cy.get(this.cartLocator).click();
        cy.contains(this.cartEvidence, productString).should("be.visible");
    }

    postiveCalculation() {
        let sum = 0;
        cy.get("article.cart-row").each((article) => {
            cy.wrap(article).within(() => {
                let actualPrice;
                let quantity;
                let displayedPrice;

                cy.get("div span").then((ele) => {
                    actualPrice = Number(
                        ele.text()
                            .split(" ")[0]
                            .replace("$", "")
                    );
                });

                cy.get("input")
                    .invoke("prop", "value")
                    .then((value) => {
                        quantity = Number(value);
                    });

                cy.get("> strong").then((ele) => {
                    displayedPrice = Number(
                        ele.text()
                            .replace("$", "")
                    );
                    sum += displayedPrice;
                });

                cy.then(() => {
                    expect(displayedPrice).to.be.closeTo((actualPrice * quantity), 0.01);
                });
            });
        });
        cy.get(".cart-total").then((ele, index, list) => {
            const total = Number(ele.text().split(" ")[1].replace("$", ""));
            expect(total).to.be.closeTo(sum, 0.01);
        })
    }
    postiveCheckout() {
        let id = 0;
        cy.get("textarea").type(this.fixtureObj.address);
        cy.get("#paymentMethod").select("Cash").should("have.value", "cash");
        cy.contains("button", "Checkout").click();
        cy.get("#cartAlert").then((ele) => {
            id = ele.text().split(" ")[1];
        })
        cy.get("a[href='/orders.html']").click();
        cy.get("article").contains(id).should("be.visible");
    }
}