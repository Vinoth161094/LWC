
import { LightningElement } from 'lwc';

export default class MyCourse extends LightningElement {
    // Local properties
    firstName = "Vinoth";
    lastName = "M";
    days = 90;
    course = ["LWC", "Apex", "Admin"];
    
    QAsolt = {
        session: "8pm",
        timing: "8.00"
    };

    isSlotAvailable = true;

    handleFirstNameChange (event) {
        this.firstName = event.target.value;
    }
}









