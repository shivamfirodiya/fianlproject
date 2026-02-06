const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", require("./routes/user.routes"));

app.use("/uploads", express.static("public/uploads"));

app.use("/api/posts", require("./routes/post.routes"));

module.exports = app;
