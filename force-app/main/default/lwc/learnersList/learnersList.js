import { LightningElement } from 'lwc';

export default class LearnerList extends LightningElement {
    learners = [
        {
            id: 1,
            name: 'Amit Sharma',
            email: 'amit.sharma@example.com',
            course: 'Salesforce Admin',
            batch: 'Weekend Batch',
            progress: 75,
            status: 'Active'
        },
        {
            id: 2,
            name: 'Neha Verma',
            email: 'neha.verma@example.com',
            course: 'Salesforce PD1',
            batch: 'Weekday Evening',
            progress: 45,
            status: 'Active'
        },
        {
            id: 3,
            name: 'Rahul Mehta',
            email: 'rahul.mehta@example.com',
            course: 'LWC Development',
            batch: 'Weekend Batch',
            progress: 90,
            status: 'Completed'
        },
        {
            id: 4,
            name: 'Priya Singh',
            email: 'priya.singh@example.com',
            course: 'Salesforce Admin',
            batch: '1:1 Training',
            progress: 30,
            status: 'Pending'
        }
    ];
}
