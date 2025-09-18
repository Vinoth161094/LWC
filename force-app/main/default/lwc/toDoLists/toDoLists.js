import { LightningElement,track } from 'lwc';

export default class ToDoLists extends LightningElement {

    newTaskAdded;
    taskIdCounter = 0;

    @track ToDoLists =[];
    
    handleTaskchange(event) {
      this.newTaskAdded  =event.target.value;
      console.log(this.newTaskAdded);


    }

    handleAddclick(event)  {

let taskId = this.taskIdCounter;
this.taskIdCounter++;

      console.log(taskId);

        let newTaskObj;

        newTaskObj= {

            taskId:taskId,
             taskName:this.newTaskAdded
        }
console.log(JSON.stringify(newTaskObj));

this.ToDoLists = [...this.ToDoLists,newTaskObj];
console.log(JSON.stringify(this.ToDoLists));
this.newTaskAdded ="";

    }

    get isToDoListAva() {

        return this.ToDoLists.length > 0;
    }

    handleRemoveTask(event) {
        let iconId;
       iconId = event.target.name
      this.ToDoLists = this.ToDoLists.filter(currenttask => currenttask.taskId !== iconId);

}
}