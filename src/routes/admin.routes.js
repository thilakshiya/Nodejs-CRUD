import { Router } from 'express'; 
import { auth, requireRole } from '../middleware/auth.js'; 
import { listUsers } from '../controllers/admin.controler.js'; 
 
const router = Router(); 
router.use(auth, requireRole('admin')); 
router.get('/users', listUsers); // admin-only 
export default router; 