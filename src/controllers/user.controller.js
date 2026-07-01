import UserModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import env from "dotenv";
import randomString from "../../randomString.js";
env.config();
const UserController = {
    register: async (req, res) => {
        try {
            const { userName, email, password } = req.body;
            if (!userName || !email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }
            const existingUser = await UserModel.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ message: "User already exists" });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = new UserModel({ userName, email, password: hashedPassword, salt });
            await newUser.save();
            res.status(201).json({ message: "User registered successfully", user: newUser });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    },
    login: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ message: "All fields are required" });
            }
            const user = await UserModel.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Invalid password" });
            }
            const apiKey = `mern-$${user._id}$-$${user.email}$-$${randomString()}$`;
            await UserModel.updateOne({ email }, { apiKey });
            const userRes = {
                _id: user._id,
                userName: user.userName,
                email: user.email,
                createAt: user.createdAt,
                updateAt: user.updatedAt
            }
            res.status(200).json({ message: "User logged in successfully", user: userRes, apiKey });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    },
}
export default UserController;