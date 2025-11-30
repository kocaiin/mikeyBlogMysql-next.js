import mysql from "mysql2/promise";

let connection;

export async function connectDB() {
    if (!connection) {
        connection = await mysql.createConnection({
            host: "localhost",     // 你的 MySQL 主机
            user: "root",          // MySQL 用户名
            password: "Example@2022#",          // MySQL 密码
            database: "blog_app"   // 你要创建的数据库名
        });
        console.log("MySQL connected");
    }
    return connection;
}
