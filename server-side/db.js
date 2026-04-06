const sqlite3 = require('sqlite3')
const {open} = require('sqlite')
const path = require('path')
const filePath = path.join(__dirname, 'bookstore.db')

async function connectDB() {
    return open({
        filename: filePath,
        driver: sqlite3.Database
    })
}

module.exports = connectDB