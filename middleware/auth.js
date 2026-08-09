const { clerkClient } = require('@clerk/clerk-sdk-node');

module.exports = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        // Verify the token with Clerk
        const payload = await clerkClient.verifyToken(token);
        req.userId = payload.sub;
        next();

    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};