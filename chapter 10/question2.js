// Add dependencies and exports
//question 1 and 3 from this chapter are throratical openions instead of programming exercise

const {buildGraph} = require("./graph"); //imported here as in common js

const roads = [
  "Alice's House-Bob's House",   "Alice's House-Cabin",
  "Alice's House-Post Office",   "Bob's House-Town Hall",
  "Daria's House-Ernie's House", "Daria's House-Town Hall",
  "Ernie's House-Grete's House", "Grete's House-Farm",
  "Grete's House-Shop",          "Marketplace-Farm",
  "Marketplace-Post Office",     "Marketplace-Shop",
  "Marketplace-Town Hall",       "Shop-Town Hall"
];

let data2;

dataForGraph=roads.map(r=>r.split('-'));  //data processed in module as per hint

roadGraph=buildGraph(dataForGraph);   //imported function called
exports.roadGraph; //exported as we do in common js 

