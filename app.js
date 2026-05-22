const http = require('http');

http.createServer(function(req,res){
res.write("On the way to become fullstack dev");
res.end();	

}).listen(3000);

console.log("Server started at 3000");
