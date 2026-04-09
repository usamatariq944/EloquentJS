import { stat } from "node:fs";
import { mkdir } from "node:fs/promises";

methods.MAKECOLLECTION = async function(request) {
  let path = urlPath(request.url);
  let stats;
  try{
    stats = await stat(path);
  } catch (error) {
    if (error.code != "ENOENT") throw error;
    await mkdir(path);
    return {status: 204};
  }

  if (stats.isDirectory()) return {status: 204};
  else if (stat) {
    console.log('not a directory')  
  }


};
//this question is an added method to file_server code in chapter we cannot run it here.It needs to be in file_server file and server started with node to check the solution



