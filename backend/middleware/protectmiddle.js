import jwt from "jsonwebtoken"

export const protect = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        res.status(401).json({ message: "Unauthorized" })
    }
    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.sendStatus(403);
        }
        req.user = decoded.id;
        next();
    });
}
export const protectAdmin = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        res.status(401).json({ message: "Unauthorized" })
    }
    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
        if (decoded?.role === "admin") {
            req.user = decoded.id;
            next();
        }
        else {
            return res.status(403).json({ message: "You are not an admin!" });
        }
    });
}
