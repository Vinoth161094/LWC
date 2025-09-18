import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class ToastDemo extends LightningElement {

    handleSuccessClick(event) {

    const myToast  =  new ShowToastEvent ({
            title: 'Success',
            message: 'Account Created Successfully',
            variant: 'success'
    })

    this.dispatchEvent(myToast);


    }

    handleErrorClick(event) {

        const myToast  =  new ShowToastEvent ({
            title: 'Error',
            message: 'Account creation error',
            variant: 'error'
    })

    this.dispatchEvent(myToast);

    }
    handleInfoClick(event) {

        const myToast  =  new ShowToastEvent ({
            title: 'Info',
            message: 'Account Info',
            variant: 'info'
    })

    this.dispatchEvent(myToast);

    }

    handleWarningClick(event) {

        const myToast  =  new ShowToastEvent ({
            title: 'Warning',
            message: 'Account Created Warning Message',
            variant: 'warning'
    })

    this.dispatchEvent(myToast);


    }

    }
