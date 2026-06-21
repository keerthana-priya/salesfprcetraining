import { LightningElement,track } from 'lwc';

export default class Trackexmpl extends LightningElement {
    // fullname = { 
    //     firstname: '',
    //     lastname: ''
    // }
    // handleClick(event){
    //     this.fullname = {firstname: 'Keerthana', lastname: 'Priya'};

    // }
    // for partial tracking we can use @track decorator
    @track fullname = {
        firstname: '',
        lastname: ''
    }
    handleClick(event){
        this.fullname.firstname = 'Keerthana';
    }
}