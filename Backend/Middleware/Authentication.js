import { CONSTANT_MESSAGE } from "../Common/Constant.js";
import jwt from "jsonwebtoken";
const validateFilter = (ValidateSchema,type) => async (req, res, next) => {

    try {

            await ValidateSchema?.validateAsync(req[type], { abortEarly: false });
            next();

        }
        catch (error) {
            if (error.isJoi) {
                return res.status(400).send({
                    success: false,
                    statusCode: 400,
                    status: CONSTANT_MESSAGE.STATUS.ERROR,
                    message: 'Validation error'
                });
            }

            return res.status(500).send({
                success: false,
                message: 'Server error',
            });   
        }
}

const authenticateToken = (req, res, next) => {
try{
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Token required"
    });
  }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(403).json({
      message: "Invalid token"
    });

  }
}

export {validateFilter, authenticateToken};