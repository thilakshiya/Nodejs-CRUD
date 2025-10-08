
import { verifyToken } from '../utils/jwd.js';
export function auth(req, res, next) { 
  const header = req.headers.authorization || ''; 
  const token = header.startsWith('Bearer ') ? header.substring(7) : null; 
  if (!token) return res.status(401).json({ error: 'No token provided' }); 
  try { 
    const decoded = verifyToken(token); 
    req.user = { id: decoded.id, role: decoded.role }; 
    next(); 
  } catch (e) { 
    res.status(401).json({ error: 'Invalid or expired token' }); 
  } 
} 
 
export function requireRole(...roles) { 
  return (req, res, next) => { 
    if (!req.user) return res.status(401).json({ error: 'Unauthenticated' 
}); 
    if (!roles.includes(req.user.role)) return res.status(403).json({ 
error: 'Forbidden' }); 
    next(); 
  }; 
}