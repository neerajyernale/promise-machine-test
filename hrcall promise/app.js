const cl = console.log;
function hrCall(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random()>0.5;
            if(success){
                let res = "candidate is selected for the first round"
                resolve(res);
            }else{
                let rej = "candidate is very poor in communication";
                reject(rej);
            }

        },1000)
    })
}

function firstRound(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random()>0.4;
            if(success){
                let res = "candidate is selected for the second round"
                resolve(res);
            }else{
                let rej = "candidate is very poor in basic";
                reject(rej);
            }

        },900)
    })




}

function secondRound(){
return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random()>0.5;
            if(success){
                let res = "candidate is selected for the third round"
                resolve(res);
            }else{
                let rej = "candidate is very poor in codeing";
                reject(rej);
            }

        },800)
    })
    
}

function thirdRound(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let success = Math.random()>0.4;
            if(success){
                let res = "candidate is selected for the required role"
                resolve(res);
            }else{
                let rej = "candidate is rejected in the third round";
                reject(rej);
            }

        },700)
    })
}
hrCall()
.then((res)=>{
    cl(res);
    return firstRound(); 
})
.then((res)=>{
    cl(res);
    return secondRound();
})
.then((res)=>{
    cl(res);
    return thirdRound();
})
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