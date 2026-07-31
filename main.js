
// Assignment 2 Roote


// 1. Log current file path and directory
const path = require("path");

function currentPath() {
  console.log({
    File: __filename,
    Dir: __dirname,
  });
}
currentPath();



// 2. Return file name
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));


// 3. Build a path from an object
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
console.log(
  buildPath({
    dir: "/folder",
    name: "app",
    ext: ".js",
  })
);


// 4. Return file extension
function getExtension(filePath) {
  return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));


// 5. Parse path and return name & extension
function parseFile(filePath) {
  const parsed = path.parse(filePath);

  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}
console.log(parseFile("/home/app/main.js"));


// 6. Check if path is absolute
function isAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolute("/home/user/file.txt"));


// 7. Join multiple segments
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));


// 8. Resolve relative path
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));


// 9. Join two paths
function joinPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(joinPaths("/folder1", "folder2/file.txt"));


// 10. Delete file asynchronously
const fs = require("fs");

function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err.message);
      return;
    }

    console.log(`${filePath} is deleted.`);
  });
}
deleteFile("./file.txt");


// 11. Create folder synchronously
function createFolder(folderName) {
  fs.mkdirSync(folderName);

  console.log("Success");
}
createFolder("./newFolder");


// 12. Event Emitter (start)
const EventEmitter = require("events");

const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");


// 13. Login Event
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");


// 14. Read file synchronously
function readFileSyncExample(filePath) {
  const data = fs.readFileSync(filePath, "utf8");

  console.log(data);
}
readFileSyncExample("./notes.txt");


// 15. Write asynchronously
function writeAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log(err.message);
      return;
    }

    console.log("File saved successfully");
  });
}
writeAsync("./async.txt", "Async save");


// 16. Check if file/folder exists
function exists(dir) {
  return fs.existsSync(dir);
}
console.log(exists("./notes.txt"));


// 17. Return OS platform and architecture
const os = require("os");

function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}
console.log(getOSInfo());


// 18. Read file using Readable Stream
const readStream = fs.createReadStream("./big.txt", "utf8");

readStream.on("data", (chunk) => {
  console.log(chunk);
});

readStream.on("end", () => {
  console.log("Finished reading");
});

// 19. Copy file using Streams
const sourceStream = fs.createReadStream("./source.txt");
const destinationStream = fs.createWriteStream("./dest.txt");

sourceStream.pipe(destinationStream);

destinationStream.on("finish", () => {
  console.log("File copied using streams");
});

// 20. Pipeline (Compress File)
const zlib = require("zlib");
const { pipeline } = require("stream");

const source = fs.createReadStream("./data.txt");
const destination = fs.createWriteStream("./data.txt.gz");

pipeline(
  source,
  zlib.createGzip(),
  destination,
  (err) => {
    if (err) {
      console.log(err.message);
      return;
    }

    console.log("File compressed successfully");
  }
);