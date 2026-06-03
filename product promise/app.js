const cl = console.log;


function fetchProductId(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
      let success = Math.random()>0.5;
      if(success){
        let res = "id fetched successfully";
        resolve(res);
      }else{
        let rej = "something went wrong while fetching the id";
        reject(rej);
      }
        
        },1000)
    })
}

function fetchProductById(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
      let success = Math.random()>0.4;
      if(success){
        let res = "product fetched successfully by id";
        resolve(res);
      }else{
        let rej = "something went wrong while fetching the product by id";
        reject(rej);
      }
        
        },900)
    })
}


function  fetchProductReview(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
      let success = Math.random()>0.5;
      if(success){
        let res = "reviews fetched successfully";
        resolve(res);
      }else{
        let rej = "something went wrong while fetching the reviews";
        reject(rej);
      }
        
        },800)
    })
}

function templating(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
      let success = Math.random()>0.6;
      if(success){
        let res = "templating done successfully";
        resolve(res);
      }else{
        let rej = "something went wrong while templating";
        reject(rej);
      }
        
        },700)
    })
}


fetchProductId()
.then((res)=>{
    cl(res);
    return fetchProductById();
})
.then((res)=>{
    cl(res);
    return fetchProductReview();
})
.then((res)=>{
    cl(res);
    return templating();
})
.then ((res)=>{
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