import { LightningElement,api } from 'lwc';

export default class VideoTask extends LightningElement {

    @api videoUrl; 

    handleUrlChange(event) {
        this.videoUrl = event.target.value;
    }
}