/// <reference types="cypress"/>

export class Search {
    constructor(fixtureObj) {
        this.fixtureObj

        this.searchLoactor = ".toolbar #search";
        this.filterLocator = "#applyFilters";
        this.searchResultLocator = "article";
        this.searchResultString = "Mini Router";

        this.emptySearchLocator = "#products p";
        this.emptySearchString = "No products found.";

        this.categoryLocator = "#category";
        this.categoryString = "Books";
        this.categoryEvidenceLocator = "div span:nth-child(1)";

        this.clearFilterLocator = "#clearFilters";
    }
    postiveSearch() {
        cy.get(this.searchLoactor).clear().type(this.searchResultString);
        cy.get(this.filterLocator).click();
        cy.get(this.searchResultLocator).should('have.length',1);
        cy.get(this.searchResultLocator).contains(this.searchResultString).should('be.visible');
    }
    negaiveSearch() {
        cy.get(this.searchLoactor).clear().type("Invalid Product");
        cy.get(this.filterLocator).click();
        cy.get(this.emptySearchLocator).should('have.text',this.emptySearchString);
    }
    postiveCategory(){
        cy.get(this.categoryLocator).select(this.categoryString).should('have.value',this.categoryString);
        cy.get(this.filterLocator).click();
        cy.get(this.searchResultLocator).each((ele,index,list) => {
            cy.wrap(ele).find(this.categoryEvidenceLocator).should('have.text',this.categoryString);
        })
    }
    clearFilter(){
        cy.get(this.categoryLocator).select(this.categoryString).should('have.value',this.categoryString);
        cy.get(this.filterLocator).click();
        cy.get(this.clearFilterLocator).click();
        cy.get(this.searchResultLocator).then((ele) => {
            expect(ele.length).to.be.above(0);
        })
    }
}