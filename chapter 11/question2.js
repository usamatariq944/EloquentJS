
function Promise_all(promises) {
  return new Promise((resolve, reject) => { 
    let array=[ ];
    let length=promises.length;  //lenght for loop
    let remain=promises.length; //lenght for count reamin as subtracting lenth will effect loop
    
    for (let i=0; i<length; i++){
      promises[i].then(value=>{
        array[i]=value;
        remain=remain-1;
        if(remain==0){resolve (array)}}).catch(reject);
      }
    if (promises.length == 0) resolve(array);

  });
}

  // Test code.
  Promise_all([]).then(array => {
    console.log("This should be []:", array);
  });
  function soon(val) {
    return new Promise(resolve => {
      setTimeout(() => resolve(val), Math.random() * 500);
    });
  }
  Promise_all([soon(1), soon(2), soon(3)]).then(array => {
    console.log("This should be [1, 2, 3]:", array);
  });
  Promise_all([soon(1), Promise.reject("X"), soon(3)])
    .then(array => {
      console.log("We should not get here");
    })
    .catch(error => {
      if (error != "X") {
        console.log("Unexpected failure:", error);
      }
    });

//commented code is tried one without loop using recursive function but is was not working out for me.
//will try again iA sometime when i got time.as it is better to do async tasks with recursive function instead of loop
//as advised by author.

    // function Promise_all(promises) {
//     return new Promise((resolve, reject) => { 
//       i=0;
//       function loop(promises,i){
//       let element= promises[i].then(a=>{element=a;}).catch((error)=>console.log('error caused',error);)
//       if(element){
//         promises[i]=element;
//         i=i+1;
//         loop(promises,i);
//       }  
//         else{
//           reject('error found at index',i);
//         }
      
//       }
//       loop(promises,i);
//     });
//   }