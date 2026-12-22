/*
 * JavaScript Servlet for Achieve
 * https://www.npmjs.com/package/achieve
 *
 * Achieve invokes servlet(session) when the
 * corresponding URL is requested.
 */

// mysql/servlets/registration.jss.mjs

import mysql from "mysql2";

const sql = "INSERT INTO users (full_name, uname, email, pword) VALUES (?, ?, ?, ?)";

/*
  Database credentials - dbcreds
  The host and database below match the setup in setup.sql.
  Provide your own username and password.
*/
  
const dbcreds = {
  host:"localhost",
  user:"your_username",
  password:"your_password",
  database:"achieve_demo"
};

export function servlet(session) {
  const p = session.params;
  const values = [p.name, p.uname, p.email, p.password];
  if (!values.every(value => typeof value === "string" && value.trim() !== "")) {
    session.response.statusCode = 400;
    return "Required fields must be nonempty strings.";
  }

  session.autoEnd = false;
  const con = mysql.createConnection(dbcreds);

  con.connect(function (err) {
    if (err) {
      console.log("connection error: " + err.message);
      session.response.end("registration failed: " + err.message);
      con.destroy();
      return;
    }

    con.execute(sql,values,function (err) {
      try {
        if (err) {
          console.log("registration error: " + err.message);
          session.response.end("registration failed: " + err.message);
          return;
        }

        console.log("registration complete: " + p.uname);
        session.response.end("registration complete");
      } finally {
        con.destroy();
      }
    });
  });
}
