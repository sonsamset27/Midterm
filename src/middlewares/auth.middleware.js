import UserModel from "../models/user.model.js";
const AuthMiddleware = {
    authMiddleware: async (req, res, next) => {
        try {
            const apiKey = req.query.apiKey;
            if (!apiKey) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const [prefix, userIdWithDollar, emailWithDollar] = apiKey.split("-$");
            const userId = userIdWithDollar.slice(0, -1);
            const email = emailWithDollar.slice(0, -1);
            if (prefix !== "mern") {
                return res.status(401).json({ message: "Unauthorized" });
            }
            const existingUser = await UserModel.findOne({ _id: userId, email });
            if (!existingUser) {
                return res.status(404).json({ message: "User not found" });
            }
            req.user = existingUser;
            next();
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
export default AuthMiddleware;