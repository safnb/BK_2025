console.log('✅ createMenu.js загружен!');

module.exports = function(req, res, next) {
    console.log(`📌 createMenu вызван для: ${req.method} ${req.url}`);
    
    // Простое меню БЕЗ БД
    res.locals.nav = [
        { title: 'Главная', url: '/' },
        { title: 'Вход', url: '/logreg' },
        { title: 'Книги', url: '/books' }
    ];
    
    console.log('📌 Установлено меню:', res.locals.nav);
    next();
};
