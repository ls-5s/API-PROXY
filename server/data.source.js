require("reflect-metadata");
const { DataSource } = require("typeorm");
const { Post } = require("./entity/Post.js"); 

 const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "123456",
    database: "test",
    synchronize: true,
    logging: false,
    entities: [Post],
    migrations: [],
    subscribers: [],
})
module.exports = { AppDataSource };