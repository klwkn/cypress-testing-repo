import { faker } from '@faker-js/faker';

describe('Dashboard Test', () => {
  let registeredUsers = [];
  beforeEach(() => {
    cy.visit('https://okiedoc-plus-ui-qa.vercel.app/');
  });

  for (let i = 0; i <= 9; i++) {
    it(`Register Bulk Data Specialist- Iteration ${i + 1}`, () => {
      const firstName = faker.person.firstName();
      const lastName = faker.person.lastName();
      const middleName = faker.person.middleName();
      const email = faker.internet.email();
      const phone = `+639${faker.string.numeric(9)}`;
      const password = 'Specialist123';

      // 2. THE DATA OBJECT: Bundle the data into an object
      const userData = {
        iteration: i + 1,
        firstName,
        lastName,
        email,
        phone,
        password,
        createdAt: new Date().toLocaleString()
      };

      // 3. THE PUSH: Add this specific user to our collector array
      registeredUsers.push(userData);

      // --- Step 1: Personal Data ---
      cy.get('.justify-between > .text-white').click();
      cy.get('.hidden > .text-white').click();
      cy.get('#firstName').type(firstName);
      cy.get('#lastName').type(lastName);
      cy.get('#middleName').type(middleName);
      cy.get('#mobileNumber').type(phone, { force: true });
      cy.get('#email').type(email);
      cy.get('#region').select('Bicol Region');
      cy.get('#province').select('Camarines Sur');
      cy.get('#city').select('City of Naga');
      cy.get('#barangay').select('Abella');
      cy.get('#zipCode').type('1200');
      cy.get('#addressLine1').type('205, J.P. Rizal Avenue Street, Rockwell Center');
      cy.get('#gender').select('Prefer not to say');
      cy.get('#password').type(password);
      cy.get('#confirmPassword').type(password);
      cy.get('#facebookProfileLink').type('https://www.facebook.com/')
      cy.get('#bMonth').select('Jan');
      cy.get('#bDay').select('1');
      cy.get('#bYear').select('1984');
      cy.get('.login-btn').click();
      
      // --- Step 2: Medical Data ---
      cy.get('.practitioner-type-grid > :nth-child(1)').click();
      cy.get('#licenseNumber').type('1111111');
      cy.get('#s2Number').type('111111');
      cy.get('#prcExpiryMonth').select('Jan');
      cy.get('#prcExpiryDay').select('1');
      cy.get('#prcExpiryYear').select('2030');
      cy.get('#ptrNumber').type('111111');
      cy.get('#hospitalName').type('OkieDoc+ Specialist');
      cy.get('input[type="file"]').selectFile('cypress/fixtures/street.png', { force: true });
      cy.get('.login-btn').click();

      // --- Step 3: HMO/AFFILIATIONS ---
      cy.get('#hmoName-0').type('OkieDoc+ QA');
      cy.get('#hmoDetails-0').type('This account is made massproduced by the QA team :)');
      cy.get('#hmoBilling-0').type('Free');
      cy.get('#hospitalName-0').type('OkieDoc+');
      cy.get('#hospitalAddress-0').type('QA Team');
      cy.get('#clinicName-0').type('OkieDoc+ Clinic');
      cy.get('#clinicAddress-0').type('QA Personnel');
      cy.get('.login-btn').click();
      
      // --- Step 4: Professional Fees ---
      cy.get('#initialConsultationFee').type('0');
      cy.get('#followUpConsultationFee').type('0');
      cy.get('#medicalCertificateFee').type('0');
      cy.get('#bankName').type('OkieDoc+');
      cy.get('#accountName').type('QA Personnel');
      cy.get('#accountNumber').type('1111111111');
      cy.get('.login-btn').click();

      // --- Step 5: Terms and Conditions ---
      cy.get(':nth-child(1) > input').click();
      cy.get(':nth-child(2) > input').click();
      cy.get('.login-btn').click();
      cy.wait(3000);
    });
  }

  // 4. THE SAVER: After all iterations finish, write the array to a file
  after(() => {
    // This creates (or overwrites) a file in cypress/fixtures/
    cy.writeFile('cypress/fixtures/registeredSpecialists.json', registeredUsers);
    
    // Pro-tip: You can also log to the console to confirm it's done
    cy.log('Successfully saved 10 users to fixtures!');
  });
});