import { LightningElement } from 'lwc';

export default class ParentHooks extends LightningElement {

    constructor() {
        super();
        console.log('Parent constructor');
}
}