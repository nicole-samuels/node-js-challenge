const fs = require('fs') 
const { buffer } = require('stream/consumers')

    const stream = fs.createWriteStream('big_file.csv')

    stream.write('id,name,age\n')


function writeFile(){
    
    for(let i = 0; i < 1e2; i++ ){
    
        // const fileSize = fs.statSync('big_file.csv').size / (1024 * 1000)
        const buffer = stream.write(`${i},name${i},age${Math.ceil(Math.random() * 85)}\n`)
    }
    if (!buffer) {
       stream.once('drain', write)
    } else {
        stream.end(() => {
        console.log('Finished writing to file')})
    }
}

writeFile()