const { error } = require('console')
const fs = require('fs')
const path = require('path')


function csvToJSON(fileName){

    const filePath = path.join(__dirname, fileName)

    // const fileSize = fs.statSync(filePath).size 
    // const fileSizeMB = (fileSize / 1024 / 1024 ).toFixed(2)
    
    // // if(fileSizeMB > maxFileSize){
    // //     throw new Error(`File '${fileName}' is too large (${fileSizeMB}MB) to process with fs.readFileSync. Use streams instead.`)
    // // }

    const initialRSS = process.memoryUsage().rss / 1024 / 1024;

    // Load file and convert to JSON
    const contents = fs.readFileSync(filePath, 'utf-8')
    const rows = contents.split('\n').filter((row)=> !isNaN(row[0])).map((row)=>row.split(','))
    const header = contents.split('\n')[0].split(',')
    
    let result = [];

    for(let i = 0;i < rows.length; i++){
 
     const object = {};
     let currentline = rows[i];
 
     for(let j = 0; j < header.length ; j++){
         object[header[j]] = currentline[j];
     }

     result.push(object);
    
    }

    const finalRSS = process.memoryUsage().rss / 1024 / 1024;

    console.log(`--- Memory ---`);
    console.log(`1. Initial Process RAM (RSS): ${initialRSS.toFixed(2)} MB`);
    console.log(`3. Final Process RAM (RSS):   ${finalRSS.toFixed(2)} MB`);
    console.log(`------------------------------`);
    console.log(`RAM Increase: ${(finalRSS - initialRSS).toFixed(2)} MB`);

    const totalRamLimit = 512; 
    if (finalRSS > totalRamLimit) {
        throw new Error(`CRASH: Process used ${finalRSS.toFixed(2)}MB, exceeding the ${totalRamLimit}MB RAM limit! Please use streams instead`);
    }
  //return result - JavaScript object
    return JSON.stringify(result); //JSON
}

try {

    csvToJSON('./big_file.csv')
    
} catch (error) {

    console.error('Heap Error: ', error.message)
}