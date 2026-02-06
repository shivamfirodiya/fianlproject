require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 8000;

/* Connect DB then start server */
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started at PORT: ${PORT}`);
    });
});
