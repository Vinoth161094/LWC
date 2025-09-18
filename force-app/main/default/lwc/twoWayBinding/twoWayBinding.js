import { LightningElement } from 'lwc';

export default class TwoWayBinding extends LightningElement {

    age;
    chosenStyle;

    handleAgeChange(event){
        this.age = event.target.value;
    }

    handleEligibleClick(event){
        if(this.age >= 18) {

this.chosenStyle ="blackgroundgreen";
this.age = null;
        }else {

this.chosenStyle ="blackgroundRed";
this.age = null;


        }
    }
}