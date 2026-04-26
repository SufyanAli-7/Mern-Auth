import jwt from 'jsonwebtoken';


 const userAuth = (req, res, next) => {

    try {
        const { token } = req.cookies;

        if (!token) {
            return res.status(401).json({success: false, message: 'Not Authorized Login again'});
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.id) {
            req.userId = decoded.id;
        } else {
            return res.status(401).json({success: false, message: 'Not Authorized Login again'});
        }

        next();

    }
        catch (error) {
        res.status(500).json({success: false, message: error.message});
    }

}    


export default userAuth;


