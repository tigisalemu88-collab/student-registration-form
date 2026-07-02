const form=document.getElementById("studentform");
form.addEventListener("submit",function(event){
    event.preventDefault();
    let fullname=document.getElementById("fullname").value;
    let studentID=document.getElementById("studentID").value;
    let department=document.querySelector('input[name="department"]:checked');
    let gender=document.querySelector('input[name="gender"]:checked');
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let phone=document.getElementById("phone").value;
    if(fullname===""){
        alert("please enter your fullname");
        return;
    }
     if(studentID===""){
        alert("please enter your studentID");
        return;
    }
     if(department===null){
        alert("please enter your department");
        return;
    }
     if(gender===null){
        alert("please enter your gender");
        return;
    }
     if(email===""){
        alert("please enter your email");
        return;
    }
    if(!email.includes("@")||!email.includes(".")){
        alert("please enter a vaild email address");
    }
     if(password===""){
        alert("please enter your password");
        return;
    }
    if(password.length<8){
        alert("your password must be contain at least 8 characters");
    }
     if(phone===""){
        alert("please enter your phone");
        return;
    }
    alert("student registration successfully!");
    console.log("Full Name:",fullname);
    console.log("Student ID:",studentID);
    console.log("Gender:",gender);
    console.log("Department:",department);
    console.log("Email:",email);
    console.log("Password:",password);
    console.log("Phone Number:",phone);
    form.reset();  
});

