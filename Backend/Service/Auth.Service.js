import bcrypt from "bcrypt";
import connection from "../Connections/DbConnection.js";
import { CONSTANT_MESSAGE } from "../Common/Constant.js";
import jwt from "jsonwebtoken";

export const register = async(UserDetails) => {
    let response = {
        statusCode: 401,
        status: CONSTANT_MESSAGE.STATUS.ERROR,
        message: CONSTANT_MESSAGE.AUTH.AUTHENTICATION_FAILED,
        data: null
    };
    try {
        const { shop_name, owner_name, email, phone,password} = UserDetails;
        const hashedPassword = await bcrypt.hash(password, 10); 
        const [shop] = await connection.query("INSERT INTO shops (shop_name, owner_name, email, phone,password) VALUES (?, ?, ?, ?,?)", [shop_name, owner_name, email, phone, hashedPassword]);
        response.statusCode = 201;
        response.status = CONSTANT_MESSAGE.STATUS.SUCCESS;
        response.message = `${shop_name} registered successfully`;
        response.data = shop;
        return response;
    } catch (error) {
        console.error(error);
        response.message = CONSTANT_MESSAGE.AUTH.INTERNAL_SERVER_ERROR;
        return response;
    }
}

export const login = async(UserDetails) => {
    let response = {
        statusCode: 401,
        status: CONSTANT_MESSAGE.STATUS.ERROR,
        message: CONSTANT_MESSAGE.AUTH.AUTHENTICATION_FAILED,
        data: null
    };
    try{
        const{email,password} = UserDetails;
        const [shop] = await connection.query("SELECT * FROM shops WHERE email = ?", [email]);
        console.log(shop);
        if(shop.length === 0){
            response.message = CONSTANT_MESSAGE.AUTH.AUTHENTICATION_FAILED;
            return response;
        }
        console.log(password);
        console.log(shop[0].Password);
        
        const isPasswordValid = await bcrypt.compare(password, shop[0].Password);
        if(!isPasswordValid){
            response.message = CONSTANT_MESSAGE.AUTH.AUTHENTICATION_FAILED;
            return response;
        }
        const token = jwt.sign(
            { id: shop[0].id, email: shop[0].email },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        response.statusCode = 200;
        response.status = CONSTANT_MESSAGE.STATUS.SUCCESS;
        response.message = "Login successful";
        response.data = shop[0];
        response.Cookie = {token:token,httpOnly:true,secure:true,maxAge:24*60*60*1000};
        return response;
    }catch(error){
        console.error(error);
        response.message = CONSTANT_MESSAGE.AUTH.INTERNAL_SERVER_ERROR;
        return response;
    }
}