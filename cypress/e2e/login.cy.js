describe('Login test', () => {
  it('should login with correct credentials', () => {
    cy.request({
      method: 'POST',
      url: 'http://localhost:3000/users/login',
      body: {
        username: 'admin',
        password: '123'
      },
      headers: {
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      console.log('Status:', response.status);
      console.log('Body:', response.body);
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq('Login successful');
    });
  });
});