const { Schema, model } = require("mongoose");

const postSchema = new Schema({
    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    coverImage: {
        type: String,
        default: null
    },

    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },

    tags: [String],

    views: {
        type: Number,
        default: 0
    },

    likesCount: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        enum: ["draft", "published"],
        default: "published"
    }

}, { timestamps: true });

//indexes
postSchema.index({ title: "text", tags: "text" });
postSchema.index({ category: 1 });
postSchema.index({ createdAt: -1 });
postSchema.index({ likesCount: -1 });

module.exports = model("Post", postSchema);
