// //1.
// const path = require('node:path');
// console.log(path.dirname("/home/user/project/index.js"));

// //2.
// const path = require('node:path');
// console.log(path.basename("/user/files/report.pdf"));

// //3.
// const path = require('node:path');
// console.log(path.join('/folder' , 'app' , '.js'));

// //4.
// const path = require('node:path');
// console.log(path.extname("/docs/readme.md"));

// //5.
// const path = require('node:path');
// console.log(path.parse("/home/app/main.js").name + path.parse("/home/app/main.js").ext);

// //6.
// let isAbsolute = function (path) {
//   return path.startsWith("/") ? console.log("true") : console.log("false");
// };
  
// isAbsolute("/home/user/file.txt");

// //7.
// const path = require('node:path');
// const join = function(path){
//     return path.join("src" , "components" , "App.js");
// }
// x = join(path);
// console.log(x);

// //8.
// const path = require('node:path');
// const absolute = function (path) {
//     console.log(path.resolve("/home/user/project/src/index.js"));
// }
// absolute(path);

// //9.
// const path = require('node:path');
// const join = function(path){
//     return path.join("/folder1", "folder2/", "file.txt")
// }
// x = join(path);
// console.log(x);

// //10.
// const fsPromises = require('node:fs/promises');

// (async function(path) {
//   try {
//     await fsPromises.unlink(path);
//     console.log(`successfully deleted ${path}`);
//   } catch (error) {
//     console.error('there was an error:', error.message);
//   }
// })('file.txt');

// //11.
// const fs = require('node:fs');

// try {
//   fs.writeFileSync('assignment.txt', 'success');
//   console.log('File written successfully');
// } catch (err) {
//   console.error('Error:', err);
// }

// //12.
// import EventEmitter from "events";
// const emitter = new EventEmitter();

// emitter.on("start" ,() => {
//     console.log("Welcome event triggered!");
//     });
// emitter.emit("start");

// //13.
// import EventEmitter from "events";
// const emitter = new EventEmitter();
// emitter.on("user logged" , (user) =>{
//     console.log(`User logged in: ${user}` );
    
// })
// emitter.emit("user logged", "Ahmed");

// //14.
// const fs = require('node:fs');
// try {
//     const data = fs.readFileSync("./notes.txt" , "utf-8");
//     console.log("file content:" , data);
// } 
// catch(err){
//     console.error("error:" , err);
// }

// //15.
// const { log } = require('node:console');
// const fs = require('node:fs');
// fs.writeFile('async.txt' , "Async save" , (err) => {
//     if (err){
//         console.log("error:" , err);
//         return;
//     } 
//     else {
//         log("File written successfully");
//     }
// });

// //16.
// const fs = require('node:fs');
// if(fs.existsSync('notes.txt')){
//     console.log('true');
    
// }else{
//     console.log('false');
// }

// //17.
// import os from "os";
// console.log("platform:" , os.platform());
// console.log("architechure:" , os.arch());

