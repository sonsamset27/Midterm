const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const randomString = () => {
    let result = "";
    for (let i = 0; i < 20; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
}
export default randomString