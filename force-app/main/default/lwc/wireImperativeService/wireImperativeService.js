import { LightningElement } from 'lwc';
import getAccounts from '@salesforce/apex/AccountImperativeService.getAccount';

export default class WireImperativeService extends LightningElement {
    accounts;
    errors;

    handleLoad(){
        getAccounts()
        .then(result=>{
            this.accounts= result;
        })
        .catch(error=>{
            this.errors= error;
        });
    }
}