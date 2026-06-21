import { LightningElement,wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountService.getAccount';

export default class Wirefunctionexmpl extends LightningElement {
    serachKey;
    accounts;
    error;
    @wire(getAccounts,{strAccountName: '$searchKey'})
    wiredAccount({data,error}){
        if(data){
            //execute some logic
            this.accounts= data;
            this.error= undefined;
        }
        else{
            this.accounts= undefined;
            this.error= error;
        }
    }
    handleChange(event){
        this.searchKey= event.target.value;
    }
}