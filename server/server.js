const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
/* using the express instance */
const app = express();

/* middleware to accept in json */
app.use(express.json());

let db = null;

/* initiating database through server */
const initiateDBAndServer = async () => {
  try {
    db = await mysql.createConnection({
      host: "localhost",
      user: "Aravind",
      password: "Aravind@123137",
      database: "goodreads",
      port: 3306,
    });
    console.log("mysql is running ...");
  } catch (error) {
    console.log(`DB Error ${error.message}`);
  }
};

initiateDBAndServer();

/* authentication token MiddleWare */
const authenticationToken = async (request, response, next) => {
  let jwtToken;
  const authHeader = request.headers["authorization"];
  if (authHeader !== undefined) {
    jwtToken = authHeader.split(" ")[1];
  }
  if (jwtToken === undefined) {
    response.status(400).send("invalid access token");
  } else {
    jwt.verify(jwtToken, "AravindPedakota", async (error, payload) => {
      if (error) {
        response.status(400).send("invalid access token");
      } else {
        request.user = payload;
        next();
      }
    });
  }
};

/* getting all users list */
app.get("/users/", async (request, response) => {
  const sqlquery = `SELECT * FROM users;`;
  const [dbResponse] = await db.query(sqlquery);
  response.send(dbResponse);
});

/* getting user by id */
app.get("/users/:id", authenticationToken, async (request, response) => {
  const { id } = request.params;
  const sqlquery = `SELECT * FROM users WHERE id=?`;
  const [dbResponse] = await db.query(sqlquery, [id]);
  response.send(dbResponse);
});

/* user registration */
app.post("/register/", async (request, response) => {
  try {
    const { username, password } = request.body;

    if (!username || !password) {
      response.status(400).send("username and password required");
      return;
    }

    /* encrypting the password */
    const hashedpassword = await bcrypt.hash(password, 10);
    const sqlquery = `SELECT * FROM users WHERE username=?`;
    const [dbResponse] = await db.query(sqlquery, [username]);

    /* checking the user exists or not  in the database */
    if (dbResponse.length > 0) {
      response.send("user already exists...");
      return;
    }

    /* if not exists insert the users */
    const userentryQuery = `INSERT INTO users (username,password) VALUES(?,?);`;
    await db.query(userentryQuery, [username, hashedpassword]);
    response.status(201).send("user created successfully");
  } catch (error) {
    response.send(`${error.message}`);
  }
});

/*checking the user in database or not */
app.post("/login/", async (request, response) => {
  try {
    const { username, password } = request.body;
    const sqlquery = `SELECT * FROM users WHERE username=?`;
    const [dbResponse] = await db.query(sqlquery, [username]);
    if (dbResponse.length < 1) {
      response.status(400).send("invalid user");
      return;
    }
    const user = dbResponse[0];

    const comparedPassword = await bcrypt.compare(password, user.password);
    if (comparedPassword === true) {
      const payload = {
        username: username,
      };
      const jwtToken = await jwt.sign(payload, "AravindPedakota"); // secret token
      response.send({ jwtToken });
    }
  } catch (error) {
    response.send(`Error Message: ${error.message}`);
  }
});

app.listen(3000, () => console.log("server running on port 3000..."));
