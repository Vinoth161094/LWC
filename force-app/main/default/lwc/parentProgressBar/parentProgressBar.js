import { LightningElement } from 'lwc';

export default class ParentProgressBar extends LightningElement {

    handleStart(event) {
        this.refs.child.start();


    }

    handleStop(event) {

        this.refs.child.stop();

    }

    handleReset(event) {

                this.refs.child.reset();



    }
}