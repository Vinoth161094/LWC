import { LightningElement } from 'lwc';
import enrollmentTemplate from './Enrollment.html';
import alumiTemplate from './Alumi.html';
import renderTemplate from './demoRender.html';


export default class DemoRender extends LightningElement {

    choosenTemplate;
    template = renderTemplate;

    render () {

        return this.template;
    }

handleClick(event) {

   this.choosenTemplate =  event.target.label;
   if (this.choosenTemplate === 'New Enrollment') {
    this.template = enrollmentTemplate;
}
else if  (this.choosenTemplate === 'Alumi') {


        this.template = alumiTemplate;


}
else{

    this.template = renderTemplate;
}
}
}   