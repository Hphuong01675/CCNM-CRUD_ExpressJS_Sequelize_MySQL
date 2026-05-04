import { Sequelize } from 'sequelize';
import db from '../models/index'; // Import db để gọi được Model User

// Cấu hình kết nối
const sequelize = new Sequelize('node_fulltask', 'root', '123456', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

/**
 * Hàm tự động chèn dữ liệu mẫu nếu chưa tồn tại
 */
let seedUserData = async () => {
    try {
        // Kiểm tra xem email mặc định đã có trong DB chưa
        let user = await db.User.findOne({
            where: { email: 'admin@gmail.com' }
        });

        // Nếu chưa có (null), tiến hành chèn mới
        if (!user) {
            await db.User.create({
                email: 'admin@gmail.com',
                password: 'password123', 
                firstName: 'Admin',
                lastName: 'System',
                address: 'HCMUTE',
                gender: true,
                roleId: 'ADMIN'
            });
            console.log('>>> Đã tự động chèn tài khoản Admin mặc định!');
        }
    } catch (e) {
        console.log('Lỗi seed data:', e);
    }
}

let connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        
        // Gọi hàm chèn dữ liệu mẫu ngay sau khi kết nối thành công
        await seedUserData();
        
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = connectDB;