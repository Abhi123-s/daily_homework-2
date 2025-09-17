const express = require('express');
const router  = express.Router();
// tiny in-memory store (lost on restart)
let lastBook = { title: '', pages: 0 };
/* ---------- pages ---------- */
router.get('/',            (req, res) => res.render('home',        { title: 'Home' }));
router.get('/add-book',    (req, res) => res.render('addBook',     { title: 'Add Book' }));
router.post('/add-book',   (req, res) => {
lastBook.title  = req.body.title;
lastBook.pages  = Number(req.body.pages);
res.redirect('/thank-you');
});
router.get('/thank-you',   (req, res) => res.render('thankYou',    { title: 'Thank You' }));
router.get('/show-title',  (req, res) => res.render('showTitle',   { title: 'Book Title',  book: lastBook }));
router.get('/show-pages',  (req, res) => res.render('showPages',   { title: 'Book Pages',  book: lastBook }));
module.exports = router;
