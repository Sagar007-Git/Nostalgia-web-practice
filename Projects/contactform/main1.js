const fs = require('fs');

if (!fs.existsSync("readme.md")) {
  console.error("Error: File 'readme.md' does not exist.");
  return;
}

var read = new Promise((resolve, reject) => {
  fs.readFile("readme.md", "utf-8", (err, data) => {
    if (err) {
      reject(err);
    } else {
      resolve(data);
    }
  });
});

read.then(data => {
  console.log(data);
})
.catch(err => {
  console.error("Error reading file:", err);
});