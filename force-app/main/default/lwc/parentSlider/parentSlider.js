import { LightningElement } from 'lwc';

export default class ParentSlider extends LightningElement {

    currentsliderValue;
    sliderchange(event){
      this.currentsliderValue =  event.target.value;


    }
}