import jwt from 'jsonwebtoken'; 
 
export function signAccessToken(payload) { 
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: 
process.env.JWT_EXPIRES || '15m' }); 
} 
 
export function verifyToken(token) { 
  return jwt.verify(token, process.env.JWT_SECRET); 
} 
 
 