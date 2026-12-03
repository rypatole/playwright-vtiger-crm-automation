const uniqueId = Date.now();
export interface LeadData {
    lastName: string;
    company: string;
    phone: string;
    mobile: string;
    designation: string;
    fax: string;
    email: string;
    leadSource: string;
    industry: string;
    website: string;
    leadStatus: string;
    rating: string;
    updatedCompany: string;
    
}

export const leadData: LeadData = {
    lastName: `Patil_${uniqueId}`,
    company: `Moneykarma_${uniqueId}`,
    updatedCompany: `Moneykarmadotcom_${uniqueId}`,
    phone: '020-234567',
    mobile: '9803758501',
    designation: 'Director',
    fax: '020-234568',
    email: 'abc@xyz.com',
    leadSource: 'Employee',
    industry: 'Banking',
    website: 'www.moneykarma.in',
    leadStatus: 'Cold',
    rating: 'Acquired',
};