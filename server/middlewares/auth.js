import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
  // Extract token from Authorization or token header
  const authHeader = req.headers.authorization || req.headers.token;
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  // If no token found, reject request
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not Authorized. Please login again.',
    });
  }

  try {
    // Verify token using secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user ID to request if valid
    if (decoded?.id) {
      req.userId = decoded.id;
      next();
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. Please login again.',
      });
    }
  } catch (error) {
    console.error('JWT verification error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Token verification failed. Please login again.',
    });
  }
};

export default userAuth;