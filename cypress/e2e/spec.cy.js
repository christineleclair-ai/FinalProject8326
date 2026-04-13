
//visits localhost:3000/ and makes an HTTP GET request and expects to get response 200 OK 
describe('get', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000/');
    cy.request('GET', '/').then((response) => {
      expect(response.status).to.eq(200);
    }
    )
  })
});


//visits local host300, posts and HTTP GET request for Object ID for Product B
//Expects GET request to return status 200 OK, and for the response to return productName of Product B
describe('read one', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000/');
    cy.request('GET', '/products/69dbb64a8d527f327f1619f6').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.productName).to.eq('Product B');

    })
  })
}); 