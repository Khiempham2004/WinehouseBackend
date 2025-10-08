import express from "express";
import bcrypt from "bcryptjs";
import LoginModel from "../model/LoginModel.js";
import jwt from "jsonwebtoken";

export const LoginController = async (req, res) => {
    try {
        const { email , password } = req.body;

        if ( !email || !password) {
            return res.status(400).json({message : "Vui lòng nhập email và mật khẩu"});
        }

        console.log("email nhận được :", email);
        console.log("password nhận được :", password);

        const loginUser = await LoginModel.findOne({ email  });

        console.log("loginUser nhận được :", loginUser);

        if (!loginUser) {
            return res.status(401).json({ message: 'Email không tồn tại' });
        }

        // So sánh mật khẩu người dùng và mật khẩu đã mã hóa
        const isPasswordValid = await bcrypt.compare(password, loginUser.password);
        if (!isPasswordValid) {
            return res.status(404).json({ message: 'Mật khẩu không đúng' });
        }
        // JWT token generation can be added here
        const tokenWine = jwt.sign({
            id: loginUser._id,
            email: loginUser.email
        }, // payload 
            process.env.JWT_SECRET,
            { expiresIn: '1d' } // thời hạn tokenf
        );

        // trả về thông tin user và token
        res.status(200).json({
            message: 'Đăng nhập thành công', tokenWine, loginUser
            // : {
            //     id: loginUser._id,
            //     email: loginUser.email,
            //     name: loginUser.name,
            //     role: loginUser.role
            // }
        });

    } catch (error) {
        console.log("error :", error);
        res.status(500).json({ message: 'Lỗi máy chủ' })
    }
}