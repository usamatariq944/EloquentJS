// On Unix systems, there is a command line tool called grep that can be used to quickly search files for a regular expression.

// Write a Node script that can be run from the command line and acts somewhat like grep. It treats its first command line argument as a regular expression and treats any further arguments as files to search. It should output the names of any file whose content matches the regular expression.

// When that works, extend it so that when one of the arguments is a directory, it searches through all files in that directory and its subdirectories.

// Use asynchronous or synchronous file system functions as you see fit. Setting things up so that multiple asynchronous actions are requested at the same time might speed things up a little, but not a huge amount, since most file systems can read only one thing at a time.


const fs = require('fs');
const { statSync, readdirSync, readFileSync } = fs;


let regex= new RegExp(process.argv[2]);
fileNames=process.argv.slice(3);
//console.log(fileNames);

for (file of fileNames){
    search(file);
}

function search(file){
    let stats = statSync(file);
    
    if (stats.isDirectory()) {
        for (let fileInDirectory of readdirSync(file)) {
          search(file + "/" + fileInDirectory);//here file is directory name.
        }
    }

    //console.log(regex.test(file));
    else if (regex.test(readFileSync(file, "utf8"))){
        console.log('content found in ',file);
    }
    
}



//solution abandoned for next part
// function search(file){
//     //console.log(regex.test(file));
//     if (regex.test(readFileSync(file, "utf8"))){
//         console.log('content found in ',file);
//     }
    
// }

