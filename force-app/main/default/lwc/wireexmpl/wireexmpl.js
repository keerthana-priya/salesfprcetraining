import { LightningElement,api,wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountService.getAccount';

export default class Wireexmpl extends LightningElement {
    searchkey;
    @wire(getAccounts,{strAccountName: '$searchkey'}) accounts;
    handleChange(event){
        this.searchkey=event.target.value;
    }
}