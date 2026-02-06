const { Schema, model } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    salt: String,

    password: {
        type: String,
        required: true
    },

    profileImageURL: {
        type: String,
        default: "/images/default.png"
    },

    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    }

}, { timestamps: true });

/* HASH PASSWORD */
userSchema.pre("save", async function () {

    if (!this.isModified("password")) return;

    const salt = randomBytes(16).toString("hex");

    const hashedPassword = createHmac("sha256", salt)
        .update(this.password)
        .digest("hex");

    this.salt = salt;
    this.password = hashedPassword;
});


/* LOGIN METHOD */
userSchema.static("matchPassword", async function (email, password) {

    const user = await this.findOne({ email });
    if (!user) return null;

    const hash = createHmac("sha256", user.salt)
        .update(password)
        .digest("hex");

    if (hash !== user.password) return null;

    return user;
});

module.exports = model("User", userSchema);
