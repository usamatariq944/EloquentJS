// Modify these definitions...

topScope.array = function(...a){let array=a; return(array);};

topScope.length = function(a){return(a.length);};

topScope.element = function(array,n){  for(i in array){ if(n==i) return array[i];   }   };

run(`
do(define(sum, fun(array,
     do(define(i, 0),
        define(sum, 0),
        while(<(i, length(array)),
          do(define(sum, +(sum, element(array, i))),
             define(i, +(i, 1)))),
        sum))),
   print(sum(array(1, 2, 3))))
`);
// → 6