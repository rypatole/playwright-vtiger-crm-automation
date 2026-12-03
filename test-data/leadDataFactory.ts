import { LeadData } from './leadData';

export function createLeadData(): LeadData {

    const uniqueId = Date.now();

    return {
        lastName: `Patil_${uniqueId}`,
        company: `Moneykarma_${uniqueId}`,
        updatedCompany: `Moneykarmadotcom_${uniqueId}`,
        phone: '020-234567',
        mobile: '9803758501',
        designation: 'Director',
        fax: '020-234568',
        email: `abc_${uniqueId}@xyz.com`,
        leadSource: 'Employee',
        industry: 'Banking',
        website: 'www.moneykarma.in',
        leadStatus: 'Cold',
        rating: 'Acquired'
    };
}