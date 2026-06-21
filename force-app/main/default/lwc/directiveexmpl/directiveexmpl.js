import { LightningElement } from 'lwc';

export default class Directiveexmpl extends LightningElement {
    firstTemplate = true;
    secondTemplate = false;

    handleChangeTemplate(){
        this.firstTemplate = true;
    }
}