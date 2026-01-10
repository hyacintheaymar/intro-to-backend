import mongoose from "mongoose";
import { Post } from "../models/post.model.js";

const createPost = async (req, res) => {
    try {
        const { name, description, age } = req.body;

        if (!name || !description || !age) {
            return res.status(400).json({ message: "All fields are required" });
        }

       const post = await  Post.create({ name, description, age });

        res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        console.error("Error creating post:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json({ posts });
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}; 
const updatePost = async (req, res) => {
    try {
        let { id } = req.params;
        if (!id) return res.status(400).json({ message: "Post id is required" });

        if (typeof id === "string" && id.startsWith(":")) {
            id = id.slice(1);
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid post id" });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: "Request body cannot be empty" });
        }

        const updates = req.body;
        const post = await Post.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json({ message: "Post updated successfully", post });
    } catch (error) {
        console.error("Error updating post:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const deletePost = async (req, res) => {
    try {
        let { id } = req.params;
        if (!id) return res.status(400).json({ message: "Post id is required" });

        if (typeof id === "string" && id.startsWith(":")) {
            id = id.slice(1);
        }

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid post id" });
        }

        const post = await Post.findByIdAndDelete(id);
        if (!post) return res.status(404).json({ message: "Post not found" });

        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        console.error("Error deleting post:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
export {createPost, getPosts, updatePost, deletePost };
        
export default createPost;