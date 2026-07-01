import { Router } from "express";
import PostController from "../controllers/post.controller.js";
import AuthMiddleware from "../middlewares/auth.middleware.js";

const PostRouter = Router();
PostRouter.post("/", AuthMiddleware.authMiddleware, PostController.createPost);
PostRouter.put("/:id", AuthMiddleware.authMiddleware, PostController.updatePost);

export default PostRouter;