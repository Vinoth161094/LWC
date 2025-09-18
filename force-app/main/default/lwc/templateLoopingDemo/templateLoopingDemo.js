import { LightningElement,track } from 'lwc';

export default class TemplateLoopingDemo extends LightningElement {

newCourseName;

      @track  course = ["LWC", "Apex", "Admin","Java"];

      
        coursechange(event){
            this.newCourseName = event.target.value;

        }

        addItem(event) {
            this.course.push(this.newCourseName);

        }   

        get isArray() {

            return this.course.length > 0;
        }

}