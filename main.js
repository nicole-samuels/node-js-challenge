const fs = require('fs')

const contents = fs.readFileSync(__dirname + '/big_file.csv', 'utf-8')


const rows = contents.split('\n').filter((row)=> !isNaN(row[0])).map((row)=>row.split(','))
const header = contents.split('\n')[0].split(',')

function csvToJSON(csv){
 
  let result = [];

  for(let i = 0;i < rows.length; i++){
 
     const object = {};
     let currentline = rows[i];
 
     for(let j = 0; j < header.length ; j++){
         object[header[j]] = currentline[j];
     }
 
     result.push(object);
 
  }
  
  //return result; //JavaScript object
  return JSON.stringify(result); //JSON
}

console.log(csvJSON(contents))