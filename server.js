const http = require("http");

const server = http.createServer((req, res) => {

  if(req.url === "/"){
    res.write("Home Page");
  }
  else if(req.url === "/about"){
    res.write("About Page");
  }
  else{
    res.write("404 Page Not Found");
  }

  res.end();
});
const PORT = process.env.PORT || 3000;
server.listen(PORT);


