import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {

  isShoppingchoosen = false;
  isReadingchoosen = false;  

    handleShoppingchange(event) {
this.isShoppingchoosen = event.target.checked;
this.isReadingchoosen =false;
this.template.querySelector(".readcheck").checked=false;
    }

    handleReadingchange(event) {
        
        this.isReadingchoosen = event.target.checked;
        this.isShoppingchoosen= false;
        this.template.querySelector(".shopcheck").checked=false;



    }
}