import { LightningElement } from 'lwc';

export default class Buttonexmpl extends LightningElement {
     clickedButtonLabel;

    handleClick(event) {
        this.clickedButtonLabel = event.target.label;
    }
}