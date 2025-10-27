describe('Submit Review', () => {
  it('should submit a review for a book', () => {
    cy.request('POST', 'http://localhost:3000/reviews', {
      bookId: 1,
      review: 'Amazing book!'
    })
    .its('status')
    .should('eq', 201);
  });
});