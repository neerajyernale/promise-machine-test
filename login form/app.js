const cl = console.log;
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');
 const form = document.getElementById('loginForm');



function onLogin(new_obj){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = new_obj.email === "abc@gmail.com" && new_obj.password ==="123456";
        if(success){
            let res = "login Successfully"
            resolve(res);
        }else{
            let err = "email or passwrod is wrong"
            reject(err);
        }
        },1000)
    })
}

function onLogSubmit(eve){
    eve.preventDefault();
    let new_obj = {
        email:emailControl.value,
        password:passwordControl.value
    }
    onLogin(new_obj)
    .then((res)=>{
        cl(res);
        Swal.fire({
            title:res,
            icon:"success",
            timer:3000
        });
    })
    .catch((rej)=>{
        cl(rej);
        Swal.fire({
            title:rej,
            icon:"error",
            timer:3000
        });

    })
} 

form.addEventListener('submit',onLogSubmit)