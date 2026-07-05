
function addTask(){

    if(document.getElementById("write").value === ""){
        alert("Please enter a task!");
        return;
    }
    else{
    let newList = document.createElement('li');

    let unorderedList = document.getElementById("unordered-list");

    unorderedList.appendChild(newList);

    newList.textContent = document.getElementById("write").value;

    document.getElementById("write").value ="";

    let deleteButton = document.createElement('button');
    deleteButton.textContent = "Delete";
    deleteButton.onclick = function() {
        unorderedList.removeChild(newList);
    };
    newList.appendChild(deleteButton);

}
}