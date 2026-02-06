const router = require("express").Router();
const postController = require("../controllers/post.controller");
const auth = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

/* CREATE */
router.post("/", auth, upload.single("coverImage"), postController.createPost);

/* READ */
router.get("/", postController.getPosts);
router.get("/:id", postController.getPostById);

/* DELETE */
router.delete("/:id", auth, postController.deletePost);

module.exports = router;
