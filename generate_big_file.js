const fs = require('fs') 

function logMemory(){
    console.log(`Memory: ${process.memoryUsage().rss / 1024 / 1024} MB`)
}

async function writeCsvInMemory(){
    const writeStream = fs.createWriteStream('big_file.csv')
    
    writeStream.on("error", (error) => console.error("Error writing to the stream: ", error))
    .on("drain", writeData)
    .write('id,name,age\n')

    let current = 0;

    function writeData(){
        const max = 10_000_000;

        while(current < max) {
            const canContinue = writeStream.write(`${current},name${current},age${Math.ceil(Math.random() * 50)}\n`);
            current++

            if(!canContinue){
                console.log('Draining..');
                break
            }

            if (current >= max) {
                logMemory();
                writeStream.end();
                break;
            }
        }
    }
    writeData();
}

writeCsvInMemory()

