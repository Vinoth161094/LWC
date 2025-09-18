import { LightningElement } from 'lwc';

export default class ParentComponentcp extends LightningElement {

showcilck;
    handleClick(event) {
   this.showcilck = true;


    }

    handleclose(event) {
        this.showcilck = false;
   
    }
}