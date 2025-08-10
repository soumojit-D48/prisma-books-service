
// const {PrismaClient} = require('@prisma/client')
const { PrismaClient } = require('../generated/prisma')


const prisma = new PrismaClient()

async function addBook(title, publishedDate, authorId){
    try {
        const newlyCreatedBook = await prisma.book.create({
            data : {
                title,
                publishedDate,
                author : {
                    connect : {id: authorId}
                }, 
            },
            include: {author: true}
        })

        return newlyCreatedBook

    } catch (e) {
        console.error(e);
        throw e
    }
}

async function getAllBooks() {
    try {
        const books = await prisma.book.findMany({
            include : {author: true}
        })

        return books
    } catch (e) {
        console.error(e);
        throw e
        
    }
}

async function getBookById(id) {
    try {
        const book = await prisma.book.findUnique({
            where: {id},
            include: {author: true}
        })

        if(!book) {
            throw new Error(`Book with id ${id} not found`)
        }
        return book
    } catch (e) {
        console.error(e);
        throw e
    }
}

// Service bug (findUnique({ where: id }) instead of findUnique({ where: { id })
async function updateBook(id, newTitle) {
    try {
        // const book = await prisma.book.findUnique({
        //     where: id,
        //     include: {author: true}
        // })

        // if(!book) {
        //     throw new Error(`Book with id ${id} not found`)
        // }

        // const updatedBook = await prisma.book.update({
        //     where: {id},
        //     data : {
        //         title: newTitle
        //     },
        //     include : {
        //         author: true
        //     }
        // })
        // return updatedBook

        // using transaction ----> 

        const updatedBook = await prisma.$transaction(async (prisma) => {
            const book = await prisma.book.findUnique({where: {id}})
            if(!book) {
                throw new Error(`Book with id ${id} not found`)
            }

            return prisma.book.update({
                where: {id},
                data: {
                    title: newTitle
                },
                include: {
                    author: true
                }
            })
        })

        return updatedBook

    } catch (e) {
        console.error(e);
        throw e
    }
}


async function deleteBook(id) {
    try {
        const book = prisma.book.findUnique({
            where: {id},
            include: {author: true}
        })
        if(!book) {
            throw new Error(`Book with id ${id} not found`)
        }
        const deletedBook = prisma.book.delete({
            where: {id},
            include: {author: true}
        })
        // whenever I delete the author i want to delete all corresponding books also
        // so have to add onDelete: Cascade in book model's author property
        return deletedBook
    } catch (e) {
        console.error(e);
        throw e
    }
}

module.exports = {addBook, getAllBooks, getBookById, updateBook, deleteBook}