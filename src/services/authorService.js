

// const {PrismaClient} = require('@prisma/client')
const { PrismaClient } = require('../generated/prisma')

const prisma = new PrismaClient()

async function addAuthor(name) {
    try {
        const newlycreatedAuthor = await prisma.author.create({
            data : {
                name,
            }
        })
        return newlycreatedAuthor

    } catch (e) {
        console.error(e);
        throw new e
        
    }
}

module.exports = {addAuthor}