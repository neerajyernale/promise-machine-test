const cl = console.log;
const titleControl = document.getElementById('title');
const textControl = document.getElementById('text');
const form = document.getElementById('BlogForm');
const blogContainer = document.getElementById('blogContainer');

let newArr = [];



function addBlog(new_obj){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = true;
            if(success){
                newArr.push(new_obj);
                let res= "blog added in database"
                resolve(res);
            }else{
                let err = "something went wrong"
                reject(err);
            }

        },800)
    })
}

function conformation(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = true;
            if(success){
              
                let res= "blog will be added on ui"
                resolve(res);
            }else{
                let err = "something went wrong will fetching data form database"
                reject(err);
            }

        },700)
    })
}

function onBlogCreate(arr){
    let result = '';
    arr.forEach(blog=>{
        result+=`
        <div class="card shadow shadow-lg">
        <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h1>${blog.title}</h1>
        <span class="badge badge-light">New Blog</span>
        </div>
        <div class="card-body">
        <p>${blog.text}</p>
        
        </div>
        <div class="card-footer"></div>
        
        
        
        
        </div>`

    });
    blogContainer.innerHTML=result;
}
onBlogCreate(newArr);

function onBlogSubmit(eve){
    eve.preventDefault();
    let new_obj ={
        title:titleControl.value,
        text:textControl.value
    }
    addBlog(new_obj)
    .then((res)=>{
        cl(res);
        return conformation();
    })
    .then((res)=>{
        cl(res);
        onBlogCreate(newArr);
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
form.addEventListener('submit',onBlogSubmit);