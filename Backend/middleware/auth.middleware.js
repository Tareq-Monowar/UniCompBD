import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            })
        }

        const token = authHeader.split(' ')[1]

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        // Store authenticated user information
        req.user = {
            id: decoded.id,
            role: decoded.role
        }

        next()

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Session expired. Please login again.'
            })
        }

        return res.status(401).json({
            success: false,
            message: 'Invalid authentication token.'
        })
    }
}