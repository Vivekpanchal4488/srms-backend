const { createClerkClient } = require('@clerk/clerk-sdk-node');

const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });

module.exports = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        // ✅ Updated method — works with latest Clerk SDK
        const payload = await clerk.verifyToken(token);
        req.userId = payload.sub;
        next();

    } catch (err) {
        console.log('Auth error:', err.message);
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};