import { LightningElement, wire } from 'lwc';
import getAccountList from '@salesforce/apex/AccountController.getAccountList';
import { updateRecord } from 'lightning/uiRecordApi'; 

export default class DataTableComponent extends LightningElement {

    columnList = [
    { label: 'Id', fieldName: 'Id' },
    { label: 'Name', fieldName: 'Name', editable: true },
    { label: 'Rating', fieldName: 'Rating' },
    
];
saveDraftValues;
    accountsList;
    accList;

    @wire(getAccountList)
    getAccountHandle({ data, error }) {
        if (data) {
            this.accountsList = data;
            this.accList = this.accountsList.slice(0, 3); 
            console.log(this.accList);
        } 
    }

    handleClick(event) {
       const rows = this.template.querySelector('lightning-datatable').getSelectedRows();
            console.log(JSON.stringify(rows));

    }

    handleSelect(event) {
      const row =  event.detail.selectedRows;
                  console.log(JSON.stringify(row));

        
    }

    handleRowAction(event) {
     console.log(JSON.stringify(event.detail.row));

    }

    handleSave(event) {
      this.saveDraftValues=  event.detail.draftValues;
    //   console.log(JSON.stringify(this.saveDraftValues));


    //   const saveDraftModifiedValues  =this.saveDraftValues.slice();
    //         console.log(saveDraftModifiedValues);
 
 const recInputs = this.saveDraftValues.slice().map(draft=> {
    const fields = Object.assign({}, draft)
    return {fields}
   


});

    }

    
}


// type: 'button',
//             typeAttributes: {
//                 variant :'brand',
//                 label: 'View',
//                 name: 'View',
//                 title: 'View',
//                 value:'open'
//             // }

//  columnList = [
//         { label: 'Id', fieldName: 'Id' },
//         { label: 'Name', fieldName: 'Name' },
//         { label: 'Rating', fieldName: 'Rating' },
//         {type: 'button-icon',
//             typeAttributes: {
//                 iconName:`action:preview`,
//                 name: 'Edit',
//                 variant: 'brand'
//             }
//         }
//     // ];

// columnList = [
//     { label: 'Id', fieldName: 'Id' },
//     { label: 'Name', fieldName: 'Name' },
//     { label: 'Rating', fieldName: 'Rating' },
//     {
//         type: 'action',
//         typeAttributes: {
//             rowActions: [
//                 {
//                     label: 'Show Details',
//                     name: 'show_details',
//                     iconName: 'utility:preview'
//                 },
//                 {
//                     label: 'Remove Details',
//                     name: 'remove_details',
//                     iconName: 'utility:delete'
//                 }
//             ]
//         }
//     }
// ];