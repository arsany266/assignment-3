// const fs = require('fs');

// // Q1

// function read(file) {
//   const read = fs.createReadStream(file, 'utf-8', { highWaterMark: 5 });

// read.on('data', (chunk) => {
//     console.log(chunk);
// });

// read.on('error', (err) => {
//     console.error('Error reading file:', err);
// });

// }
// read('big.txt')

// -----------------------------------------------------------

// // Q2

// const fs =require ('fs')

// function copy(x, y) {
//   const read = fs.createReadStream(x, 'utf-8');
//   const write = fs.createWriteStream(y);

//   read.on('data', (chunk) => {
//     write.write(chunk);
//   });

//   read.on('error', (err) => {
//     console.error('Error reading file:', err);
//   });
// }

// copy('big.txt', 'copy.txt')

// --------------------------------------------------

// // Q3

// const fs =require ('fs')

// function copy(x, y) {
//   const read = fs.createReadStream(x, 'utf-8');
//   const write = fs.createWriteStream(y);

//   read.pipe(write);

// }

// copy('data.txt', 'newData.txt')

// -----------------------------------------------------

// // part2 1-

// const http = require("http");
// const fs = require("fs");

// filePath = "part2/users.json";

// const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// const server = http.createServer((req, res) => {
//   if (req.url === "/post/user" && req.method === "POST") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const newUser = JSON.parse(body);

//       const ExistUser = users.find((user) => user.email === newUser.email);

//       if (ExistUser) {
//         res.end(
//           JSON.stringify({ message: "User with this email already exists" }),
//         );
//         return;
//       }

//       users.push(newUser);
//       fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//       res.end(JSON.stringify({ message: "User added successfully" }));
//     });
//   }
// });
// server.listen(4000, () => {
//   console.log("Server is running on port 4000");
// });


// // Q2

// const http = require("http");
// const fs = require("fs");

// filePath = "part2/users.json";

// const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// const server = http.createServer((req, res) => {
//   if (req.url.startsWith("/user/") && req.method === "PATCH") {
//     let body = "";

//      const id = req.url.split("/")[2]; 

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {

//   const updatedData = JSON.parse(body);

//       const userIndex = users.findIndex((user) => user.id == id);
//       if (userIndex === -1) {
//         res.end(JSON.stringify({ message: "User not found" }));
//         return;
//       }
//       users[userIndex] = { ...users[userIndex], ...updatedData };
//       fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//       res.end(JSON.stringify({ message: "User updated successfully" }));

//     });
//   }
// });
// server.listen(4000, () => {
//   console.log("Server is running on port 4000");
// });




// // ------------------------------------
// // // Q3

// const http = require("http");
// const fs = require("fs");

// filePath = "part2/users.json";

// const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// const server = http.createServer((req, res) => {
//   if (req.url.startsWith("/user/") && req.method === "DELETE") {

//      const id = req.url.split("/")[2]; 
//       const userIndex = users.findIndex((user) => user.id == id);
//       if (userIndex === -1) {
//         res.end(JSON.stringify({ message: "User not found" }));
//         return;
//       }

//       users.splice(userIndex, 1);
//       fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//       res.end(JSON.stringify({ message: "User deleted successfully" }));
//     }});

// server.listen(4000, () => {
//   console.log("Server is running on port 4000");
//   });


// ====================================

// // // Q4

// const http = require("http");
// const fs = require("fs");

// filePath = "part2/users.json";

// const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// const server = http.createServer((req, res) => {
//   if (req.url === "/get/all/user/" && req.method === "GET") {

//     if (users.length === 0) {
//       res.end(JSON.stringify({ message: "No users found" }));
//       return;
//     }else{
//     res.end(JSON.stringify(users));
//     }
//   }
// });


// server.listen(4000, () => {
//   console.log("Server is running on port 4000");
//   });



// ===================================


// // // Q5
// const http = require("http");
// const fs = require("fs");

// filePath = "part2/users.json";

// const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// const server = http.createServer((req, res) => {
//   if (req.url.startsWith("/user/") && req.method === "GET") {

//       const id = req.url.split("/")[2];

//       const user = users.find((user) => user.id == id);

//       if (!user) {
//         res.end(JSON.stringify({ message: "User not found" }));
//         return;
//       }
//       res.end(JSON.stringify(user));
//     }});

// server.listen(4000, () => {
//   console.log("Server is running on port 4000");
//   });



// =========================================================
// part 3 


// Q1 
// el event loop hia 7aga mwgoda f el node js bt5li el code ysht8l bsor3a lma bigi lih request mo3in w hit25r msh bio2f ystnah howa bi5li 7aga tania hia t3mlo w b3den howa bid2 f 7aga 8erha w btfdl tlf f dawra mostmra 

// Q2
// library for universal hia library mktoba b lo8t el C , el java script hia lo8a mktoba b el node.js deh 7aga el hard m,sh bi3rf yfhmha aw kroot el shashaa f hna b2a btigi do el libuv w hia elli btwffr el thread pool w f el 3adi bikono 4  3shan lw feh kza req hia t3mlo ,, hia el eid bta3t el java script


//Q3
// btst5dm el event loop w el libuv lma el async ybd2 zai el reading file el node js btbtdi tb3t ll libuv w b3d lma y5las bio2f f 7aga esmah el callback queue w da bto2f fih kol el 7agat ell mstnia dora enha ttnfz w b3d keda el event loop bta5od el 7aga w btnfzha f el call stack



//Q4
// call stack : howa el ms2ool eno ytab3 el codes elli btsht8l
//event queue: mkan bttgm3 feh el codes ell 5lsst f el background w mstnya dora enha ttnfz
// event loop: howa el ms2ool eno y5od el codes ell feh f el event queue w y3mlha execute f el call stack


//Q5

//thread pool : howa goz2 mn el libuv w biwfr 4 threads 3shan y3mlo handle ll codes el t2ila 
// 3shan 28ir el size bta3hom bktb keda : proccecs.env.UV_THREADPOOL_SIZE = 8;   ------ keda ana 8irthom mn 4 l 8


//Q6
//el blocking el node.js binfzzo f el main thread w lw twl el server kolo byo2f w msh hy5dm request tany 
//el non blocking el node.js bi5li el libuv y3mlo handle b el visual threads bta3tha 