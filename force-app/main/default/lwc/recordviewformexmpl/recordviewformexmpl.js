import { LightningElement,api } from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import ANNUALREVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import BILLINGCITY_FIELD from '@salesforce/schema/Account.BillingCity';
import BILLINGCOUNTRY_FIELD from '@salesforce/schema/Account.BillingCountry';

export default class Recordviewformexmpl extends LightningElement {
    nameField = NAME_FIELD;
    industryField = INDUSTRY_FIELD;
    annualRevenueField = ANNUALREVENUE_FIELD;
    phoneField = PHONE_FIELD;
    billingCityField = BILLINGCITY_FIELD;
    billingCountryField = BILLINGCOUNTRY_FIELD;

    @api recordId = "001dM00003sWO8rQAG";
    @api objectApiName = 'Account';
}