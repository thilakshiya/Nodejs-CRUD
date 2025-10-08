import { Router } from 'express'; 
import { register, login, me } from '../controllers/auth.controler.js'; 
import { auth } from '../middleware/auth.js'; 
 
const router = Router(); 
router.post('/register', register); // public 
router.post('/login', login);       // public 
router.get('/me', auth, me);        // private 
export default router;  