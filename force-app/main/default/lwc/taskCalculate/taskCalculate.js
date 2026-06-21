import { LightningElement } from 'lwc';

export default class TaskCalculate extends LightningElement {
    number1 = 0;
    number2 = 0;
    result = 0;

    Number1Change(event) {
        this.number1 = parseInt(event.detail.value);
    }

    Number2Change(event) {
        this.number2 = parseInt(event.detail.value);
    }    
    
    addNumbers(){
        return this.result = 'Result of Addition: ' + (this.number1 + this.number2);
    }

    subtractNumbers(){
        return this.result = 'Result of Subtraction: ' + (this.number1 - this.number2);
    }

    multiplyNumbers(){
        return this.result = 'Result of Multiplication: ' + (this.number1 * this.number2);
    }

}