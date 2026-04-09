async function locateScalpel(nest) {
    let currentNest = nest.name;
    while (true) {
      let scalpelEntry = await anyStorage(nest, currentNest, "scalpel");
      if (scalpelEntry == currentNest)
        return currentNest;
      currentNest = scalpelEntry; //as it may moved fwd to will check the new nest bassed on this entry 
    }
  }
    
  function locateScalpel2(nest) {
    function locate(currentNest) {
      return anyStorage(nest, currentNest, "scalpel").then(scalpelEntry => {
        if (scalpelEntry == currentNest) 
          return currentNest;
        else
          return locate(scalpelEntry);
      });
    }
    return locate(nest.name);
  }
  
    //done without await but forget i was doing asyncrodous programmig

//   function locateScalpel2(nest) {
//     let currentNest=nest.name;
//     function test(currentNest){
//       scalpelEntry = anyStorage(nest, currentNest, "scalpel");
//       return scalpelEntry;    
//     }
//     let entry=test(currentNest);
//     if (entry==currentNest){
//     return entry}
//     else {
//       currentnest=entry;
//       test(currentNest);
//     }
    
//   }
  
  locateScalpel2(bigOak).then(console.log);// → Butcher Shop

  