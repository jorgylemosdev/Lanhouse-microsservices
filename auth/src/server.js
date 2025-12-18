const cookieParser = require("cookie-parser");
const cors = require("cors");
const http = require("node:http");
const { AppServer } = require("./app");
const { _env } = require("./lib/env");

AppServer.use(
  cors({
    credentials: true,
    origin: ["http://localhost:3000", "http://localhost:5173"],
    methods: ["GET", "HEAD", "POST", "PATCH", "PUT", "DELETE"],
  })
);
app.use(cookieParser());

const server = http.createServer(AppServer);

if (_env.NODE_ENV != "test") {
  try {
    server.listen(_env.PORT, () => {
      console.log(`Listening at port ${_env.PORT}`);
    });
  } catch (err) {
    console.error(err);
  }
}
