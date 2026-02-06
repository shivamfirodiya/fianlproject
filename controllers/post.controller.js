const Post = require("../models/post.model");

//create post
exports.createPost = async (req, res) => {
    try {
        const post = await Post.create({
            ...req.body,
            coverImage: req.file ? "/uploads/" + req.file.filename : null,
            author: req.user._id
        });

        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


/* GET ALL POSTS (pagination + filtering + search) */
exports.getPosts = async (req, res) => {
    try {
        let { page = 1, limit = 10, category, search, sort } = req.query;

        page = Number(page);
        limit = Number(limit);

        const query = { status: "published" };

        if (category) query.category = category;

        if (search) {
            query.$text = { $search: search };
        }

        let sortOption = { createdAt: -1 };
        if (sort === "popular") sortOption = { likesCount: -1 };

        const posts = await Post.find(query)
            .populate("author", "fullName profileImageURL")
            .populate("category", "name")
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Post.countDocuments(query);

        res.json({
            page,
            totalPages: Math.ceil(total / limit),
            total,
            posts
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


//get single post
exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "fullName profileImageURL")
            .populate("category", "name");

        if (!post) return res.status(404).json({ message: "Post not found" });

        post.views += 1;
        await post.save();

        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


//delete post
exports.deletePost = async (req, res) => {
    try {
        await Post.deleteOne({
            _id: req.params.id,
            author: req.user._id
        });

        res.json({ message: "Post deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
