

import { LightningElement } from 'lwc';

export default class TemplateLoopingwithObjectarray extends LightningElement {

    students = [
        {
            RollNo: 1,
            Name: "Jack",
            Average: 90
        },
        {
            RollNo: 2,
            Name: "Jill",
            Average: 99
        }
    ];

}