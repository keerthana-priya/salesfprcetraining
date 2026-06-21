import { LightningElement } from 'lwc';

export default class Getterexmpl extends LightningElement {
    title='';
    fristname='';
    lastname='';

    titleChanged(event){
        this.title=event.detail.value;
    }
    firstnameChanged(event){
        this.fristname=event.detail.value;
    }
    lastnameChanged(event){
        this.lastname=event.detail.value;
    }

    get fullname(){
        return 'Title:'+this.title + ' First Name:' + this.fristname + ' Last Name:' + this.lastname;
    }
}