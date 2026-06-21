import { LightningElement } from 'lwc';

export default class Foreachexmpl extends LightningElement {
    contacts = [
        {
            Id: 1,
            Name: 'John Doe',
            Title: 'VP of Engineering',
        },
        {
            Id: 2,
            Name: 'Jane Smith',
            Title: 'VP of Sales',
        },
        {
            Id: 3,
            Name: 'Michael Johnson',
            Title: 'CEO',
        },
    ];
}