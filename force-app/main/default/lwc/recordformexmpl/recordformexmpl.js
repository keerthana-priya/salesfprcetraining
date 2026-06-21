import { LightningElement, api } from 'lwc';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';

export default class Recordformexmpl extends LightningElement {
    // @api objectApiName = 'Account';
    // @api recordId = '001dM00003sWO8rQAG';

    // for specific fields
    @api objectApiName = 'Account';
    @api recordId = '001dM00003sWO8rQAG';
    fields = [NAME_FIELD, REVENUE_FIELD, INDUSTRY_FIELD];
}