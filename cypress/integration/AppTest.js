/// <reference types="cypress" />

import { RegistrationPage } from "./pages/registeration";
import { Login } from "./pages/login";
import { Search } from "./pages/search";
import { Cart } from "./pages/cart";

describe("ECommerce system testing register & login", function () {
  let fixtureObj;
  let register;
  let login;

  before(function () {
    cy.fixture("example.json").then((fixture) => {
      fixtureObj = fixture;
      register = new RegistrationPage(fixtureObj);
      login = new Login(fixtureObj);
    });
  });
  beforeEach(function () {
    cy.visit("http://localhost:3000");
  })

  it("validate positive registration", function () {
    register.postiveRegistration();
  });

  it("validate negative registration with duplicate email", function () {
    register.negativeRegistrationDoublicate();
  });

  it("validate negative registration with missing required fields", function () {
    register.negativeRegistration();
  });

  it('validate login with postive data', function () {
    login.postiveLogin();
  })

  it('validate login with negative invalid data', function () {
    login.negativeLogin();
  })
});

describe("ECommerce system testing search page", function () {
  let fixtureObj;
  let login;
  let search;
  let cart;
  let cookie;
  let ProductNames = [
    "Exploratory Testing Dice",
    "Laptop Stand",
    "Ergonomic Keyboard"
  ]

  before(function () {
    cy.fixture("example.json").then((fixture) => {
      fixtureObj = fixture;
      login = new Login(fixtureObj);
      search = new Search(fixtureObj);
      cart = new Cart(fixtureObj);
      cy.visit("http://localhost:3000");
      login.postiveLogin();
      cy.getCookie("session_id").then((session_cookie) => {
        cookie = session_cookie;
      });
    });
  });
  beforeEach(function () {
    cy.setCookie(cookie.name, cookie.value);
    cy.visit("http://localhost:3000/shop.html");
  })

  it('validate search for product and find it', function () {
    search.postiveSearch();
  })

  it('validate search for invalid product', function () {
    search.negaiveSearch();
  })

  it('validate search with postive category', function () {
    search.postiveCategory();
  })

  it('validate search clear filter works', function () {
    search.clearFilter();
  })

  ProductNames.forEach((product) => {
    it('validate add item to the cart', function () {
      cart.postiveAddToCart(product);
    })
  })

  describe("ECommerce system testing cart page", function () {
    let fixtureObj;
    let login;
    let cart;
    let cookie;

    before(function () {
      cy.fixture("example.json").then((fixture) => {
        fixtureObj = fixture;
        login = new Login(fixtureObj);
        cart = new Cart(fixtureObj);
        cy.visit("http://localhost:3000");
        login.postiveLogin();
        cy.getCookie("session_id").then((session_cookie) => {
          cookie = session_cookie;
        });
      });
    });
    beforeEach(function () {
      cy.setCookie(cookie.name, cookie.value);
      cy.visit("http://localhost:3000/cart.html");
    })

    it('validate cart calculation helper', function () {
      cart.postiveCalculation();
    })

    it('validate cart checkout', function () {
      cart.postiveCheckout();
    })
  })
})

describe('ECommerce Regression testing using API and SQL', function () {
  let fixtureObj;
  let cookieHeader;
  let orderid;
  let userId;
  let transactionId;

  before(function () {
    cy.fixture("example.json").then((fixture) => {
      fixtureObj = fixture;
      cy.request({
        method: 'POST',
        url: 'http://localhost:3000/api/auth/login',
        body: {
          email: fixtureObj.email,
          password: fixtureObj.password
        },
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        }
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.message).to.include('Login successful');

        cy.getCookie('session_id').then((cookie) => {
          cookieHeader = `${cookie.name}=${cookie.value}`;
        });
        cy.then(() => {
          cy.task('queryDb', {
            query: "SELECT id FROM users WHERE email=?",
            values: [fixtureObj.email]
          }).then((data) => {
            userId = data[0].id;
            expect(userId).to.be.eq(4);
            cy.log(userId)
          })
        })
      });
    });
  });

  it('search for product', function () {
    cy.request({
      method: 'GET',
      url: 'http://localhost:3000/api/products',
      qs: {
        search: "Cable Organizer",
        category: "",
        sort: "name",
        minPrice: "",
        maxPrice: ""
      },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Cookie: cookieHeader
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.products[0].name).to.include('Cable Organizer');
    });
  });

  it('Add product to cart', function () {
    cy.request({
      method: 'POST',
      url: 'http://localhost:3000/api/cart/add',
      body: {
        productId: 16,
        quantity: 1
      },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Cookie: cookieHeader
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.message).to.include('added');
    });
    cy.then(() => {
      cy.task('queryDb', {
        query: "SELECT product_id FROM cart_items WHERE user_id=?",
        values: [userId]
      }).then((data) => {
        productId = data[0].product_id;
        expect(productId).to.be.eq(16);
      })
    })
  });

  it('Checkout from cart', function () {
    cy.request({
      method: 'POST',
      url: 'http://localhost:3000/api/checkout',
      body: {
        address: fixtureObj.address,
        paymentMethod: "cash"
      },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Cookie: cookieHeader
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.message).to.include('created');
      orderid = res.body.order.orderId;
      cy.log(orderid);
    });
    cy.then(() => {
      cy.task('queryDb', {
        query: "SELECT product_id FROM order_items WHERE order_id=?",
        values: [orderid]
      }).then((data) => {
        expect(data[0].product_id).to.be.eq(productId);
      })
    })
  });
});