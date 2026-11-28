// Assignment => 1

// function obj () {
//     console.log({
//         file : __filename,
//         dir   : __dirname
//     })
// }
// obj()
//_______________________________________________________________________________
// Assignment => 2

// const path = require('path')
// function fileName (filePath){
//     return path.basename(filePath)
// }
// console.log(fileName("/user/files/report.pdf"))
//_______________________________________________________________________________

// Assignment => 3

// const path = require('path')
// function getPath (filePath){
//     return path.format(filePath)
// }
// console.log(getPath({ dir:"/folder", name:"app", ext:".js"}))
//_______________________________________________________________________________

// Assignment => 4

// const path = require('path')
// function fileName (fileName){
//     return path.extname(fileName)
// }
// console.log(fileName("/docs/readme.md"))
//_______________________________________________________________________________

// Assignment => 5

// const path = require('path')
// function fileName (fileName){
//     const parsed = path.parse(fileName)
//     return {
//         Name : parsed.name,
//         Ext  : parsed.ext
//     }
// }
// console.log(fileName("/home/app/main.js"))
// _______________________________________________________________________________

// Assignment => 6

// const path = require('path')
// function fileName (fileName){
//     return path.isAbsolute(fileName)
// }
// console.log(fileName("/home/user/file.txt"))
// _______________________________________________________________________________

// Assignment => 7

// const path = require('path')
// function fileName (folder1 , folder2 , file) {
//     return path.join(folder1 , folder2 , file)
// }
// console.log(fileName("src", "components", "App.js"))
// _______________________________________________________________________________

// Assignment => 8

// const path = require('path')
// function fileName (fileName){
//     return path.resolve(fileName)
// }
// console.log(fileName("./index.js"))
// _______________________________________________________________________________

// Assignment => 9

// const path = require('path')
// function fileName (folder,file){
//     return path.join(folder,file) 
// }
// console.log(fileName("/folder1", "folder2/file.txt"))
// _______________________________________________________________________________

// Assignment => 10

// const fs = require('fs')
// function deleteFile (fileName){
//     fs.unlink(fileName , (err)=>{
//         if(err){
//             return 'err'
//         }
//     })
// }
// deleteFile("./file.txt")
// _______________________________________________________________________________

// Assignment => 11

// const fs = require('fs')
// function createFile (file){
//     fs.mkdirSync(file,{recursive : true})
//     return "success"
// }
// createFile("./nawFile")
// _______________________________________________________________________________

// Assignment => 12

// import {EventEmitter} from 'events'
// const event = new EventEmitter()
// event.on('start',()=>{
//     console.log("Welcome event triggered!")
// })
// event.emit('start')     
// _______________________________________________________________________________

// Assignment => 13

// import {EventEmitter} from 'events'
// const event = new EventEmitter()
// event.on('login' , (name)=>{
//     console.log(`User logged in: ${name}`)
// })
// event.emit("login","Ahmed")
// _______________________________________________________________________________

// Assignment => 14

// const fs = require('fs')
// const data = fs.readFileSync('./notes.txt' , 'utf-8')
// console.log(data)
// _______________________________________________________________________________

// Assignment => 15

// const fs = require('fs')
// const data = fs.writeFile("./async.txt" , "Async save" , (err)=>{
//     console.log(err)
// } )
// console.log({data})
// _______________________________________________________________________________

// Assignment => 16

// const fs = require('fs')
// const checkPath = fs.existsSync('./notes.txt')
// console.log({checkPath })
// _______________________________________________________________________________

//  Assignment => 17

// const os = require('os');

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getSystemInfo())

// _______________________________________________________________________________

//  Assignment => 18

// import {createReadStream} from 'fs'
// const readStream = createReadStream('./big.txt' , {
//     encoding : 'utf-8',
//     highWaterMark : 1024
// })
// readStream.on('data',(data)=>{
//     console.log({data})
// })
// _______________________________________________________________________________

//  Assignment => 19

// import {createReadStream , createWriteStream} from 'fs'
// const readStream = createReadStream('./source.txt' , {
//     encoding : 'utf-8',
//     highWaterMark : 1024
// })
// const writeStream = createWriteStream('./dest.txt')
// readStream.pipe(writeStream)
// writeStream.on('finish' , ()=>{
//     console.log('File copied using streams')
// })
// _______________________________________________________________________________

//  Assignment => 20

// const fs = require('fs');
// const zlib = require('zlib');
// const { pipeline } = require('stream');

// function compressFile(inputPath, outputPath) {
//   const readStream = fs.createReadStream(inputPath);
//   const gzip = zlib.createGzip();
//   const writeStream = fs.createWriteStream(outputPath);

//   pipeline(readStream, gzip, writeStream, (err) => {
//     if (err) {
//       console.error('Pipeline failed:', err);
//     } else {
//       console.log('File compressed successfully');
//     }
//   });
// }

// compressFile('./data.txt', './data.txt.gz');

// _______________________________________________________________________________

//  Assignment => http 


import http from 'http'
import fs from 'fs'
const server = http.createServer((req,res)=>{
    let url = req.url
    let method = req.method
    let write = (mas)=>{
        res.write(mas)
        res.end()
    }



    if(url == '/users' && method == 'POST'){
        let data = ''
        req.on('data' , (chunk)=>{
            data += chunk
        })
        req.on('end' , ()=>{
            data = JSON.parse(data)
            let email = data.email
            const rawData= fs.readFileSync('./users.json','utf-8')
            const users = JSON.parse(rawData || '[]')
            let userIndex = users.findIndex((user)=>{
                if(user.email == email ){
                    return true
                }
            })
            if(userIndex > -1){
                return write("Email already exists.")
            }
            users.push(data)
            fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
            write("User added successfully.")
            
        })
    }else if(url.startsWith('/users/') && method == 'PATCH'){
        let data = ''
        req.on('data' , (chunk)=>{
            data += chunk
        })
        req.on('end', ()=>{
            data = JSON.parse(data)
            const parts = url.split('/')
            const id = Number(parts[parts.length - 1])
            const rawData = fs.readFileSync('./users.json', 'utf-8')
            const users = JSON.parse(rawData || '[]')
            const userIndex = users.findIndex((user)=>{
                if(user.id == id){
                    return true
                } 
            })
            if(userIndex == -1){
               return write("User ID not found.")
            }
            if (data.age !== undefined) users[userIndex].age = data.age
            if (data.name !== undefined) users[userIndex].name = data.name
            if (data.email !== undefined) users[userIndex].email = data.email
             fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
            write('user age updated successfuly')
        })
    }else if(url.startsWith('/users/') && method == 'DELETE'){
        const parse = url.split('/')
        const id = Number(parse[parse.length - 1])
        const rawData = fs.readFileSync('./users.json' , 'utf-8')
        const users = JSON.parse(rawData || '[]')
        const userIndex = users.findIndex((user)=>{
            if(user.id == id){
                return true
            }
        })
        if (userIndex == -1){
            return write('User ID not found.')
        }
        users.splice(userIndex , 1)
        fs.writeFileSync('./users.json', JSON.stringify(users, null, 2))
        write('User deleted successfully.')
    }else if(url == '/users' && method == 'GET'){
        const rawData = fs.readFileSync('./users.json' , 'utf-8')
        const users = JSON.parse(rawData || '[]')
        write(JSON.stringify(users, null , 2))
    }

})
server.listen(3000 , ()=>{
    console.log('server is running...')
})



