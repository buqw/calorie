const express = require('express')
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware')
const {
    register,
    login,
    logout,
    changePassword,
    forgotPassword,
    verifyResetCode,
    resetPassword,
    deleteAccount
} = require('../controllers/AuthController')


router.post("/register", register);
router.post('/login',login);
router.post('/logout', authMiddleware, logout);
router.post('/changePassword', authMiddleware, changePassword);
router.post('/forgotPassword', forgotPassword);
router.post('/verifyResetCode', verifyResetCode);
router.post('/resetPassword', resetPassword)
router.delete('/deleteAccount',authMiddleware,deleteAccount);

router.get('/me', authMiddleware, (req, res) => {
    res.status(200).json({
        authenticated: true,
        user: {
            _id: req.user._id,
            username: req.user.username,
            email: req.user.email
        }
    });
});

module.exports = router;