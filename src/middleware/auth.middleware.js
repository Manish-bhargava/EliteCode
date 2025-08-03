import jwt from 'jsonwebtoken';
import { db } from '../libs/db.js';
export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    
  } catch (error) {
    console.error(error);
    return res.status(403).json({ message: 'Forbidden' });
  }
  
  const user = db.user.findUnique({
    where: { id: decoded.userId,

     },
     select:{
        id: true,   
        name: true,
        email: true,
        image: true,
        role: true,
        createdAt: true,
        updatedAt: true
     }
  });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  req.user = user;
  next();
}
