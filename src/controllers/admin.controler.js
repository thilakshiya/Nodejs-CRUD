import User from '../models/User.js'; 
 
export async function listUsers(req, res) { 
  try { 
    const users = await User.find({}, 'name email role createdAt'); 
    res.json(users); 
  } catch (e) { 
    res.status(500).json({ error: e.message }); 
  } 
} 
 