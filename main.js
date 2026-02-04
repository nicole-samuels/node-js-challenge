const fs = require('fs')

const contents = fs.readFileSync(__dirname + '/big_file.csv', 'utf-8')

const lines = contents.split('\n')
const header = lines[0].split(',')
console.log(header)
const rowsa = lines.splice(1)

const rows = contents.split('\n').map((row) =>{
    row.split(',')
})