//this question took 2 days for me due to object.prototype concept which was not included in this chapter

specialForms.set = (args, scope) => {

      if (args.length != 2 || args[0].type != "word") {
           throw new SyntaxError("Incorrect use of set");
       }
     
       const name = args[0].name;
       const value = evaluate(args[1], scope);//similar to define function till there

       while(scope){
         if(Object.prototype.hasOwnProperty.call(scope, name)){
         scope[name]=value;  //updating the value
         return value;
         } //checking the current scope we have with binding name
         scope=Object.getPrototypeOf (scope); //we will get in outer scope now our scope is updated to outer scope
         //our updating scope we will repaeat same procedure again and again till we get got out of all scopes
       }
       throw new ReferenceError('provided binding is not defined in any scope'); 
      
   };
   
   run(`
   do(define(x, 4),
      define(setx, fun(val, set(x, val))),
      setx(50),
      print(x))
   `);
   // → 50
   run(`set(quux, true)`);
   // → Some kind of ReferenceError