const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const clearBtn = document.querySelector(".btn-clear")
const itemFilter = document.getElementById("filter");
const formBtn = itemForm.querySelector("button")
let  isEditMode = false;

// Event Listeners



const displayItems = () => {
    const itemsFromStorage = getItemsFromStorage()
    itemsFromStorage.forEach((item) => onAddItemToDom(item));
    checkUI()
}

const onAddSubmitItem = (e) => {
    e.preventDefault();
    const newItem = itemInput.value
    // Validate Input
    if(newItem === ''){
        alert("Please add Input Item");
        return;
    }

    // check for edit mode

    if(isEditMode){
        const itemToEdit = itemList.querySelector('.edit-mode');

        removeItemFromLocalStorge(itemToEdit.textContent);
        itemToEdit.classList.remove('edit-mode');
        itemToEdit.remove();
        isEditMode = false;
    }else {
        if(checkIfItemExit(newItem)) {
            alert('That item already Exits !')
            return
        }
    }

    // create item to DOM Element
    onAddItemToDom(newItem);

    // Add item to local storage

    addItemToStorage(newItem)
  
     checkUI()
    itemInput.value =  ''
}


const onAddItemToDom = (item) => {
     // Create list Items
    const li = document.createElement('li')
    li.appendChild(document.createTextNode(item))
    const button = createButtons('remove-item btn-link text-red') 
    li.appendChild(button)
   
    itemList.appendChild(li) 
}

const addItemToStorage = (item) => {
    let itemsFromLocalStorage = getItemsFromStorage()
    // Add New item to array

    itemsFromLocalStorage.push(item);

    // Convert to JSON string and set to local Storage
    localStorage.setItem('items', JSON.stringify(itemsFromLocalStorage))

}

const getItemsFromStorage = () => {
    let itemsFromLocalStorage;

    if (localStorage.getItem('items') === null) {
        itemsFromLocalStorage = []
    } else {
        itemsFromLocalStorage = JSON.parse(localStorage.getItem('items'))
    }

    return itemsFromLocalStorage
}


const  createButtons = (classes) => {
    let button = document.createElement('button');
    button.className = classes;
    const icon = createBtnIcon('fa-solid fa-xmark');
    button.appendChild(icon)
    return button;
    
}

const createBtnIcon = (iconsClass) => {
    const icon = document.createElement('i');
    icon.className = iconsClass;
    return icon
}


const onClickItem =(e) => {
    if(e.target.parentElement.classList.contains('remove-item')) {
        removeItem(e.target.parentElement.parentElement)
    }else {
        setItemToEdit(e.target)
    }
}


function checkIfItemExit(item) {
    const itemsFromLocalStorage = getItemsFromStorage();
    return itemsFromLocalStorage.includes(item)
  
}




const setItemToEdit = (item) => {
    isEditMode = true;
    itemList.querySelectorAll('li').forEach((i) => i.classList.remove('edit-mode'))
    item.classList.add('edit-mode') ;
    formBtn.innerHTML  = `<i class="fa-solid fa-pen"></i> Update Item`
    formBtn.style.backgroundColor = `#228B22`
    itemInput.value = item.textContent
}

const removeItem = (item) => {
       if(confirm('Are you sure want to delete ?')){
        
        // Remove item from DOM
        item.remove();
         

        // Remove item from storage

        removeItemFromLocalStorge(item.textContent)
        
        checkUI()


       }
}

const removeItemFromLocalStorge = (item) => {

    let itemsFromLocalStorage = getItemsFromStorage()
    // filter out item to be removed   // filter is high order array which return new array
    itemsFromLocalStorage =  itemsFromLocalStorage.filter((i) =>  i != item)
    

    // reset to local storage
    localStorage.setItem('items', JSON.stringify(itemsFromLocalStorage))


    console.log(itemsFromLocalStorage)

}


const clearAllList = () => {
    while(itemList.firstChild){
        console.log(itemList.firstChild)
        itemList.removeChild(itemList.firstChild)
    }

    localStorage.removeItem('items')

      checkUI()
}

const filterItems = (event) => {

    const items = document.querySelectorAll("li")
    const text = event.target.value.toLowerCase()
    console.log(text)
    items.forEach((item) => {
        const filterItem = item.firstChild.textContent.toLowerCase();
        if (filterItem.indexOf(text) != -1) {
            item.style.display = 'flex'
        } else {
            item.style.display = 'none'
        }
    })
    
}




function checkUI() {
    
    itemInput.value = ''


    const items =  document.querySelectorAll("li")
    if(items.length === 0) {
       clearBtn.style.display = 'none';
       itemFilter.style.display = 'none'
    }else {
         clearBtn.style.display = 'block';
       itemFilter.style.display = 'block'
    }
    

    formBtn.innerHTML = `<i class="fa-solid fa-plus"></i> Add Item`
    formBtn.style.backgroundColor = '#333'

    isEditMode = false;
}



// Initialize App

function init() {

    itemForm.addEventListener("submit", onAddSubmitItem)
    itemList.addEventListener("click", onClickItem);
    clearBtn.addEventListener("click", clearAllList);
    itemFilter.addEventListener("input", filterItems)
    document.addEventListener("DOMContentLoaded", displayItems)
    checkUI()
}



init()



