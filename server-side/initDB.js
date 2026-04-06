const fs = require('fs')
const connectDB = require('./db')

async function init() {
    const db = await connectDB()

    const schema = fs.readFileSync('./schema.sql', 'utf-8')
    await db.exec(schema)

    const seed = fs.readFileSync('./seed.sql', 'utf-8')
    await db.exec(seed)

    console.log("Database Initialize")
}

init()