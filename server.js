const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb://abatberdimuratov2_db_user:ab92at02ber@ac-w8yqgdl-shard-00-00.j0tltx2.mongodb.net:27017,ac-w8yqgdl-shard-00-01.j0tltx2.mongodb.net:27017,ac-w8yqgdl-shard-00-02.j0tltx2.mongodb.net:27017/?ssl=true&replicaSet=atlas-7kgoxl-shard-0&authSource=admin";    

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB:", err.message);
    else {
      console.log("Mongodb connection succeed");
      module.exports = client;
    //   console.log(client);
      const app = require("./app")
      const server = http.createServer(app);
      let PORT = 3000;

      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
        );
      });
    }
  }
);