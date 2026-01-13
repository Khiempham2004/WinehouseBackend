import jwt from 'jsonwebtoken';

export const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "thieu token! Vui long nhap lai. " });
        }

        // Giai ma token
        jwt.verify(token, process.env.JWT_SECRET, (err, decoded));
        if (err) {
            return res.status(403).json({ message: "Token khong hop le" });
        }

        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); // cho phep ltuc qua controller
    } catch (error) {
        console.error("Middleware verification error:", error);
        res.status(403).json({ message: "Token khong hop le", error: error.message });
    };
}
