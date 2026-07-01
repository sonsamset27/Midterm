import PostModel from "../models/post.model.js";
import UserModel from "../models/user.model.js";
const PostController = {
    createPost: async (req, res) => {
        try {
            const { userId, content } = req.body;
            if (!userId || !content) {
                return res.status(400).json({ message: "All fields are required" });
            }
            const existingUser = await UserModel.findById(userId);
            if (!existingUser) {
                return res.status(404).json({ message: "User not found" });
            }
            const newPost = new PostModel({ userId, content });
            await newPost.save();
            res.status(201).json({ message: "Post created successfully", post: newPost });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    },
    updatePost: async (req, res) => {
        try {
            const { content } = req.body;
            const { id } = req.params;
            if (!content) {
                return res.status(400).json({ message: "All fields are required" });
            }
            const existingPost = await PostModel.findById(id);
            if (!existingPost) {
                return res.status(404).json({ message: "Post not found" });
            }
            const updatedPost = await PostModel.findByIdAndUpdate(id, { content }, { new: true });
            res.status(200).json({ message: "Post updated successfully", post: updatedPost });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

}

export default PostController;