import { LightningElement } from 'lwc';

export default class Reactiveexmpl extends LightningElement {
    name="Wipro";
    changeHandler(event){
        this.name=event.target.value;
    }
}