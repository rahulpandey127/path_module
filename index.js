let express = require("express");
let path = require("path");
let app = express();

app.get("/", (req, res) => {
  let pathUrl = "/public/documents/folder1/javascript.pdf";
  console.log("File name =" + path.basename(pathUrl)); //yaha file name milega
  console.log("Directory name =" + path.dirname(pathUrl)); //yaha directory means kis folder ke andar hai uska name milega
  console.log("Extension name =" + path.extname(pathUrl)); //yaha file ka extension loke pdf ya jpg ya jpeg milega

  let parse = path.parse(pathUrl); //yaha complete object me dirname,filename,extension ,root ka data mil jayega
  console.log(parse.ext);
});

app.get("/path", (req, res) => {
  //yaha absolute path milega means starting se kis folder ke andar hai uska path milega
  let fullPath = path.join(
    __dirname,
    "public",
    "documents",
    "folder1",
    "javascript.pdf"
  );
  res.json({ root: fullPath });
});

app.use(express.static(path.join(__dirname, "public"))); //ye relative path hai

app.get("/resolve", (req, res) => {
  let resolvePath = path.resolve("public", "javascript.pdf"); //ye aapko absolute path dega means statring se kis folder ke andar hai uska path milega
  res.json({ root: resolvePath });
});

app.get("/createpath", (req, res) => {
  let createPath = path.join(
    "public",
    "documents",
    "folder1",
    "javascript.pdf"
  );
  //ye appko ek naya path bana kar dega jaise /public/documents/folder1/javascript.pdf
  res.json({ path: createPath });
});

app.get("/relativepath", (req, res) => {
  let relativePath = path.relative(
    "public/documents",
    "folder1/javascript.pdf"
  );
  //ye appko ek naya path bana kar dega jaise /public/documents/folder1/javascript.pdf
  res.json({ path: relativePath });

  //   example : {
  //   "path": "..\\..\\folder1\\javascript.pdf"
  // }
});

app.listen(3000, (err) => {
  console.log("Server start successfully on port no. 3000");
});
