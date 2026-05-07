describe('Dashboard Test', () => {
  beforeEach(() => {
    cy.visit('https://okiedoc-plus-ui-qa.vercel.app/')
  })

  // Successful register dummy test account.
  // Keep in mind that the more you ctrl+S this code, 
  // it will register another Kai Doe account.
  // Apologies for the influx of the kaidoe accounts in the database devs!
  it('Register Successfully [complete info]', () => {
    const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    const mobileNumber = `+639${randomBody}`;
    const email = `cypress_${Date.now()}@gmail.com`;
    cy.get('.button-group > :nth-child(2)').click();
    cy.get('#firstName').type('Cypress');
    cy.get('#lastName').type('Cypher');
    cy.get('#middleName').type('Cycle');
    cy.get('#email').type(email);
    cy.get('#bMonth').select('Jan');
    cy.get('#bDay').select('1');
    cy.get('#bYear').select('1984');
    cy.get('#gender').select('Male');
    cy.get('#mobileNumber').type(mobileNumber, { force : true });
    cy.get('#region').select('Bicol Region');
    cy.get('#province').select('Camarines Sur');
    cy.get('#city').select('City of Naga');
    cy.get('#barangay').select('Abella');
    cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
    cy.get('#addressLine2').type('Metro Manila, Makati');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('Cypress@1984');
    cy.get('#confirmPassword').type('Cypress@1984');
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.wait(1000);
    cy.get('.login-btn').click();
    cy.wait(3000);
  })
  
  //Register with missing required fields
  it('Register Failed [incomplete info]', () => {
    const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    const mobileNumber = `+639${randomBody}`;
    const email = `kaidoe_${Date.now()}@mailinator.com`;
    cy.get('.button-group > :nth-child(2)').click();
    // cy.get('#firstName').type('Kai');
    cy.get('#lastName').type('Doe');
    cy.get('#middleName').type('nomen nescio');
    // cy.get('#email').type(email);
    // cy.get('#bMonth').select('Jan');
    // cy.get('#bDay').select('1');
    // cy.get('#bYear').select('1984');
    cy.get('#gender').select('Prefer not to say');
    // cy.get('#mobileNumber').type(mobileNumber, { force : true });
    cy.get('#region').select('NCR');
    // cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
    // cy.get('#addressLine2').type('Metro Manila, Makati');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('KaiDoe@1984');
    cy.get('#confirmPassword').type('KaiDoe@1984');
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.get('.login-btn').click();
    cy.wait(2000);
  })
  
  // Invalid email format
  it('Register Failed [invalid email format]', () => {
    const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    const mobileNumber = `+639${randomBody}`;
    const email = `kaidoe_${Date.now()}`; //invalid format
    cy.get('.button-group > :nth-child(2)').click();
    cy.get('#firstName').type('Kai');
    cy.get('#lastName').type('Doe');
    cy.get('#middleName').type('nomen nescio');
    cy.get('#email').type(email);
    cy.get('#bMonth').select('Jan');
    cy.get('#bDay').select('1');
    cy.get('#bYear').select('1984');
    cy.get('#gender').select('Prefer not to say');
    cy.get('#mobileNumber').type(mobileNumber, { force : true });
    cy.get('#region').select('NCR');
    cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
    cy.get('#addressLine2').type('Metro Manila, Makati');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('KaiDoe@1984');
    cy.get('#confirmPassword').type('KaiDoe@1984');
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.get('.login-btn').click();
    cy.wait(2000);
  })

  //Register with Weak Password
  it('Register Failed [weak password]', () => {
    const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    const mobileNumber = `+639${randomBody}`;
    const email = `kaidoe_${Date.now()}@mailinator.com`;
    cy.get('.button-group > :nth-child(2)').click();
    cy.get('#firstName').type('Kai');
    cy.get('#lastName').type('Doe');
    cy.get('#middleName').type('nomen nescio');
    cy.get('#email').type(email);
    cy.get('#bMonth').select('Jan');
    cy.get('#bDay').select('1');
    cy.get('#bYear').select('1984');
    cy.get('#gender').select('Prefer not to say');
    cy.get('#mobileNumber').type(mobileNumber, { force : true });
    cy.get('#region').select('NCR');
    cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
    cy.get('#addressLine2').type('Metro Manila, Makati');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('123'); //Weak Password
    cy.get('#confirmPassword').type('123'); //Confirm Weak Password
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.get('.login-btn').click();
    cy.wait(2000);
  })

  //Registering with existing email
  it('Register Failed [existing email]', () => {
    const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    const mobileNumber = `+639${randomBody}`;
    //const email = `kaidoe_${Date.now()}@mailinator.com`;
    cy.get('.button-group > :nth-child(2)').click();
    cy.get('#firstName').type('Kai');
    cy.get('#lastName').type('Doe');
    cy.get('#middleName').type('nomen nescio');
    cy.get('#email').type('kaidoe1@mailinator.com'); //existing email
    cy.get('#bMonth').select('Jan');
    cy.get('#bDay').select('1');
    cy.get('#bYear').select('1984');
    cy.get('#gender').select('Prefer not to say');
    cy.get('#mobileNumber').type(mobileNumber, { force : true });
    cy.get('#region').select('NCR');
    cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
    cy.get('#addressLine2').type('Metro Manila, Makati');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('KaiDoe@1984');
    cy.get('#confirmPassword').type('KaiDoe@1984');
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.get('.login-btn').click();
    cy.wait(2000);
  })

  //Registering with min/max boundary values
  it('Register Failed [min/max boundary values]', () => {
    // const randomBody = Math.floor(100000000 + Math.random() * 900000000);
    // const mobileNumber = `+639${randomBody}`;
    const email = `kaidoe_${Date.now()}@mailinator.com`;
    cy.get('.button-group > :nth-child(2)').click();
    
    //max value lastname, firstname, middlename
    cy.get('#firstName').type('Kaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaai');
    cy.get('#lastName').type('Dooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooe');
    cy.get('#middleName').type('nomen nesciooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo');
    
    cy.get('#email').type(email);
    cy.get('#bMonth').select('Jan');
    cy.get('#bDay').select('1');
    cy.get('#bYear').select('1984');
    cy.get('#gender').select('Prefer not to say');
    cy.get('#mobileNumber').type('+63929'); //min value
    cy.get('#region').select('NCR');
    cy.get('#addressLine1').type('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tempor tempor vulputate. Nunc dignissim vel ex sed dapibus. Vivamus lacus nunc, dapibus ac purus ut, placerat vehicula erat. In sed dapibus urna. Pellentesque consequat pharetra odio eu ultricies. Nunc fringilla libero sit amet semper malesuada. Quisque nec nisi sit amet felis commodo luctus. Quisque eros nunc, sollicitudin nec mi a, convallis vehicula justo. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Mauris commodo sagittis ex, nec congue augue sollicitudin sit amet. Nam aliquet neque velit, ut gravida sapien auctor a. Nam ornare ligula metus, et egestas velit sagittis ac. Suspendisse vitae accumsan elit. Etiam massa diam, consectetur in dolor non, aliquet gravida massa. Etiam mi purus, consectetur commodo bibendum vel, viverra id orci. Pellentesque molestie congue orci, vel vehicula massa. Mauris rhoncus elementum mauris. Nulla sapien nunc, molestie sit amet ex interdum, euismod aliquet enim. Nam ornare sit amet leo sed maximus. Maecenas turpis dui, commodo ornare nisl sit amet, ultricies convallis tortor. Aliquam erat volutpat. Nulla facilisi. Suspendisse pretium risus posuere ex pretium gravida. Vestibulum aliquet erat enim, in suscipit nisi tincidunt vel. Maecenas mattis, ante ut tincidunt volutpat, mi erat consequat lectus, et congue mauris nibh hendrerit dui. Duis dolor nisi, dictum vitae viverra non, fermentum sit amet odio. Integer posuere elementum justo vitae dictum. Ut malesuada a ex ultrices placerat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Pellentesque eu urna id nibh auctor lacinia. Nam fringilla nisl at libero vulputate, vitae bibendum nisi ullamcorper. Nullam tincidunt est sed nisl sodales ultrices. Morbi lectus lacus, gravida vitae rhoncus nec, convallis at nunc. Nullam semper ipsum augue, et aliquet sapien placerat eu. Pellentesque pulvinar vitae ex in tempor. Phasellus a tincidunt ex. Nullam et mattis felis, sed dapibus metus. Praesent cursus rhoncus pellentesque. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vestibulum rutrum ex sit amet mauris suscipit commodo. Proin dictum malesuada auctor. Ut tempus, turpis vel mollis tristique, erat ex dapibus nulla, ut vestibulum risus dui vel lectus. ');
    cy.get('#addressLine2').type('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus tempor tempor vulputate. Nunc dignissim vel ex sed dapibus. Vivamus lacus nunc, dapibus ac purus ut, placerat vehicula erat. In sed dapibus urna. Pellentesque consequat pharetra odio eu ultricies. Nunc fringilla libero sit amet semper malesuada. Quisque nec nisi sit amet felis commodo luctus. Quisque eros nunc, sollicitudin nec mi a, convallis vehicula justo. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Mauris commodo sagittis ex, nec congue augue sollicitudin sit amet. Nam aliquet neque velit, ut gravida sapien auctor a. Nam ornare ligula metus, et egestas velit sagittis ac. Suspendisse vitae accumsan elit. Etiam massa diam, consectetur in dolor non, aliquet gravida massa. Etiam mi purus, consectetur commodo bibendum vel, viverra id orci. Pellentesque molestie congue orci, vel vehicula massa. Mauris rhoncus elementum mauris. Nulla sapien nunc, molestie sit amet ex interdum, euismod aliquet enim. Nam ornare sit amet leo sed maximus. Maecenas turpis dui, commodo ornare nisl sit amet, ultricies convallis tortor. Aliquam erat volutpat. Nulla facilisi. Suspendisse pretium risus posuere ex pretium gravida. Vestibulum aliquet erat enim, in suscipit nisi tincidunt vel. Maecenas mattis, ante ut tincidunt volutpat, mi erat consequat lectus, et congue mauris nibh hendrerit dui. Duis dolor nisi, dictum vitae viverra non, fermentum sit amet odio. Integer posuere elementum justo vitae dictum. Ut malesuada a ex ultrices placerat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Pellentesque eu urna id nibh auctor lacinia. Nam fringilla nisl at libero vulputate, vitae bibendum nisi ullamcorper. Nullam tincidunt est sed nisl sodales ultrices. Morbi lectus lacus, gravida vitae rhoncus nec, convallis at nunc. Nullam semper ipsum augue, et aliquet sapien placerat eu. Pellentesque pulvinar vitae ex in tempor. Phasellus a tincidunt ex. Nullam et mattis felis, sed dapibus metus. Praesent cursus rhoncus pellentesque. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vestibulum rutrum ex sit amet mauris suscipit commodo. Proin dictum malesuada auctor. Ut tempus, turpis vel mollis tristique, erat ex dapibus nulla, ut vestibulum risus dui vel lectus. ');
    cy.get('#zipCode').type('1200');
    cy.get('#password').type('KaiDoe@1984');
    cy.get('#confirmPassword').type('KaiDoe@1984');
    cy.get(':nth-child(33) > .terms-checkbox > .checkmark').click();
    cy.get(':nth-child(34) > .terms-checkbox > .checkmark').click();
    cy.get('.login-btn').click();
    cy.wait(2000);
  })

})