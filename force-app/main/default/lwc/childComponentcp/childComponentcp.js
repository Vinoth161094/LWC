import { LightningElement } from 'lwc';

export default class ChildComponentcp extends LightningElement {

    handleClose() {

     const myEvent =  new CustomEvent ('close',{detail:[100,200]});

     this.dispatchEvent(myEvent);
    }
}