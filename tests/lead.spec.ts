import { test,expect } from '../fixtures/testFixtures';
import { loginData } from '../test-data/loginData';


test.afterEach(async ({ leadPage, leadData }) => {

    await leadPage.deleteLeadIfExists(
        leadData.lastName,
        leadData.updatedCompany
    );
});

test('Create, search, edit and delete lead successfully', async ({ loginPage, leadPage,leadData}) =>  {
    
    // Login
    await loginPage.navigate();

    await loginPage.login(loginData.username,loginData.password);

    // Lead Page
   

    // Create Lead
    await leadPage.clickNewLead();
    await leadPage.createLead(leadData);

    // Validate created lead
    await leadPage.validateLead(leadData);

    // Search Lead
    await leadPage.searchLead(leadData.lastName);
    await leadPage.validateSearchResult(leadData.company);

    // Edit Lead

    await leadPage.editLead(leadData.updatedCompany);

    // Search after edit
    await leadPage.searchLead(leadData.lastName);

    // Validate update
    await leadPage.validateUpdatedLead(leadData.updatedCompany);

    // Delete Lead
    await leadPage.deleteLead(leadData.lastName,leadData.updatedCompany);
    
    // Validate deletion
    await leadPage.validateDeletion(leadData.updatedCompany);
});

test('Should not create lead without last name', async ({ loginPage, leadPage }) => {

    await loginPage.navigate();

    await loginPage.login(
        loginData.username,
        loginData.password
    );

    await leadPage.clickNewLead();

    await leadPage.createLeadExpectingValidation(
        {
            lastName: '',
            company: 'NegativeTestCompany',
            updatedCompany: 'NegativeTestCompanyUpdated',
            phone: '020-234567',
            mobile: '9803758501',
            designation: 'Director',
            fax: '020-234568',
            email: 'negative@test.com',
            leadSource: 'Employee',
            industry: 'Banking',
            website: 'www.example.com',
            leadStatus: 'Cold',
            rating: 'Acquired'
        },
        'Last Name cannot be empty'
    );
});

test('Should return no results for non-existing lead', async ({
    loginPage,
    leadPage
}) => {

    await loginPage.navigate();

    await loginPage.login(
        loginData.username,
        loginData.password
    );

    await leadPage.searchLead('DoesNotExist_12345');

    await leadPage.validateNoSearchResults('DoesNotExist_12345');
});