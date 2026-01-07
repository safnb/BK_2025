console.log('✅ createUser.js загружен!');

module.exports = function(req, res, next) {
    console.log(`👤 createUser вызван для: ${req.method} ${req.url}`);
    
    res.locals.user = null;
    if (req.session && req.session.user_id) {
        res.locals.user = { 
            _id: req.session.user_id,
            username: req.session.username || 'Без имени'
        };
        console.log('👤 Установлен user:', res.locals.user);
    }
    
    next();
};
