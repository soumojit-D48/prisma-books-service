const bookService = require('../services/bookService.js')

exports.addBook = async (req, res) => {
    try {
        const {title, publishedDate, authorId} = req.body
        if (!title || !authorId) {
        return res.status(400).json({ error: "Title and Author ID are required" });
    }
        const book = await bookService.addBook(title, new Date(publishedDate), authorId)

        res.status(201).json({book})
    } catch (e) {
        res.status(400).json({error: e.message})
    }
}

exports.getAllBooks = async (req, res) => {
    try {
        const books = await bookService.getAllBooks()
        res.json(books)
    } catch (e) {
        res.status(500).json({error: e.message})
        
    }
}

exports.getBookById = async (req, res) => {
    try {
        const book = await bookService.getBookById(parseInt(req.params.id))

        if(book){
            res.json(book)
        } else {
            res.status(404).json({message : "Book not found"})
        }
    } catch (e) {
        res.status(500).json({error: e.message})
    }
}

exports.updateBook = async (req, res) => {
    try {
        const {title} = req.body
        if(!title) return res.status(400).json({error: "Title is required"})
        const id = parseInt(req.params.id, 10) // "2" → 2 as decimal
        //   id    Int     @id @default(autoincrement())
        const book = await bookService.updateBook(id, title)
        res.json(book)
    } catch (e) {
        if(e.message && e.message.includes("not found")) {
            return res.status(404).json({error: e.message})
        }   
        console.error('controller updateBook error:', e);
        res.status(500).json({ error: e.message });
    }
}


exports.deleteBook = async (req, res) => {
    try {
        await bookService.deleteBook(parseInt(req.params.id))
        res.json({message: `Deleted book with id ${req.params.id}`})
    } catch (e) {
        res.status(400).json({error: e.message})
        
    }
}