const cl = console.log;

const stdForm = document.getElementById('stdForm');
const fnameControl= document.getElementById('fname');
const lnameControl = document.getElementById('lname');
const ageControl = document.getElementById('age');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
const student = document.getElementById("Student");

const submitbtn = document.getElementById("submitbtn")
const button = document.getElementById('updatestdBtn')


let stdArr = [

    {
        stdID: 1,
        fname: "Aartii",
        lname: "karbhari",
        age: "20",
        email: "aartii08@gmail.com",
        contact: 7994785489
    },

    {
        stdID: 2,
        fname: "Siyaa",
        lname: "Patil",
        age: "21",
        email: "siyaaa@gmail.com",
        contact: 6879243893
    },

    {
        stdID: 3,
        fname: "Navyaa",
        lname: "Roy",
        age: "26",
        email: "navyaa08@gmail.com",
        contact: 6879243893
    },

    {
        stdID: 4,
        fname: "Vaibhav",
        lname: "Munde",
        age: "21",
        email: "Vaibhav25@gmail.com",
        contact: 6879243893
    },

    {
        stdID: 5,
        fname: "Adityaa",
        lname: "Kapoor",
        age: "28",
        email: "navyaa08@gmail.com",
        contact: 6879243893
    }

];


if (localStorage.getItem("stdArr")) {
    stdArr = JSON.parse(localStorage.getItem("stdArr"));
}else{
    localStorage.setItem("stdArr", JSON.stringify(stdArr));
}


// Save Data
const saveData = () => {
    localStorage.setItem("stdArr", JSON.stringify(stdArr));
};

//read functionality
function createTable (arr){
    let result = "";
    arr.forEach((std,i)=>{
        result +=`
        
                <tr>
                <td>${i+1}</td>
                <td>${std.fname}</td>
                <td>${std.lname}</td>
                <td>${std.age}</td>
                <td>${std.email}</td>
                <td>${std.contact}</td>

                <td>
                <button class="btn btn-lg btn-primary" data-id="${std.stdID}" onclick="onEdit(this)">
                <i class="fa-solid fa-pen-to-square"></i>
                </button>
                </td>

                <td>
                <button class="btn btn-lg btn-danger" data-id="${std.stdID}" onclick="onDelete(this)">
                <i class="fa-solid fa-trash"></i>
                </button>
                </td>
                </tr>`
    })

    student.innerHTML=result;

}

createTable(stdArr);

//Add functionality

function onStdAdd(eve){
    eve.preventDefault();

    let stdobj = {
    stdID: crypto.randomUUID(),
    fname: fnameControl.value,
    lname: lnameControl.value,
    age: ageControl.value,
    email: emailControl.value,
    contact: contactControl.value
}
    console.log(stdobj)
    stdArr.push(stdobj);

    localStorage.setItem("stdArr", JSON.stringify(stdArr));

    createTable(stdArr);
    stdForm.reset();

    swal.fire({
        title: "New sudent added sucessfully",
        icon : "success",
        timer : 3000,

    })
}
stdForm.addEventListener('submit',onStdAdd);


//onEdit functionality
function onEdit(ele){

    let Edit_ID = ele.getAttribute('data-id');

    let Edit_OBJ = stdArr.find(t=>{
        return t.stdID == Edit_ID;
    });

    
    fnameControl.value = Edit_OBJ.fname;
    lnameControl.value = Edit_OBJ.lname;
    ageControl.value = Edit_OBJ.age;
    emailControl.value = Edit_OBJ.email;
    contactControl.value = Edit_OBJ.contact;

    stdForm.setAttribute('edit-id', Edit_ID);

    submitbtn.classList.add('d-none');
    button.classList.remove('d-none');
}

//update functionality
function onstdUpdate(){

    let update_ID = stdForm.getAttribute('edit-id');
    console.log(update_ID)

    let updated_OBJ = {
        
        fname: fnameControl.value,
        lname: lnameControl.value,
        age: ageControl.value,
        email: emailControl.value,
        contact: contactControl.value
    };

    console.log(updated_OBJ)

    localStorage.setItem("stdArr", JSON.stringify(stdArr));

    let getIndex = stdArr.findIndex(t=>{
        return t.stdID == update_ID;
    });

     console.log(getIndex)

        stdArr[getIndex] = updated_OBJ;

        createTable(stdArr);

        stdForm.reset();

        submitbtn.classList.remove('d-none');
        button.classList.add('d-none');

        stdForm.removeAttribute('edit-id');

        swal.fire({
        title: "student updated sucessfully",
        icon : "success",
        timer : 3000,

    })
    }


//remove functionality
function onDelete(ele){
    let getConfirm = confirm('Are you Sure');

    if (getConfirm){
        let Delete_ID = ele.getAttribute('data-id');
        let getIndex = stdArr.findIndex(t=>{
            return t.stdID == Delete_ID;
        });


        localStorage.setItem("stdArr", JSON.stringify(stdArr));

            stdArr.splice(getIndex,1)
            createTable(stdArr);
            console.log(stdArr);

            swal.fire({
            title: " student data removed sucessfully",
            icon : "success",
            timer : 3000,})
        

    }
}

stdForm.addEventListener('submit',onStdAdd);
button.addEventListener('click',onstdUpdate)



