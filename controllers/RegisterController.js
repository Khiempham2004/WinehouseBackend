import brypt from 'bcryptjs';
import iwt from 'jsonwebtoken';
import RegisterModel from '../model/RegisterModel.js';

export const RegisterController = async (req, res) => {
    try {
        console.log("req.body nhận được :", req.body);

        const { firstName, lastName, email, phone, password } = req.body;


        if (!firstName || !lastName || !email || !phone || !password) {
            return res.status(400).json({ message: "Vui long nhap day du thong tin! " });
        };

        //kiểm trang có trùng email hay không
        // console.log("Email đã nhận :", email);
        const existUser = await RegisterModel.findOne({ email: email.trim().toLowerCase() });
        // console.log("existUser nhận được :", existUser);

        if (existUser) {
            return res.status(400).json({ message: 'Email đã tồn tại' })
        }

        //mã hóa mật khẩu 
        // brypt ma hóa mật khẩu
        const handlePassword = await brypt.hash(password, 10);

        const newWine = new RegisterModel({
            firstName,
            lastName,
            email: email.trim().toLowerCase(),
            phone,
            password: handlePassword,
        });
        await newWine.save();

        res.status(200).json({ message: 'Đăng ký thành công' })
    } catch (error) {
        console.log("error :", error);
        return res.status(500).json({ message: 'Lỗi máy chủ' })
    }
}