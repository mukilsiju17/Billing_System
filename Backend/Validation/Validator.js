import Joi from "joi";

export const shopSchema = Joi.object({

  shop_name: Joi.string()
    .min(2)
    .max(255)
    .required()
    .messages({
      "string.empty": "Shop name is required",
      "string.min": "Shop name must be at least 2 characters",
      "string.max": "Shop name cannot exceed 255 characters"
    }),

  owner_name: Joi.string()
    .min(2)
    .max(255)
    .required()
    .messages({
      "string.empty": "Owner name is required"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required"
    }),

  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone number must be 10 digits"
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters"
    })  

});

export const loginSchema = Joi.object({

  email: Joi.string().email().required(),

  password: Joi.string().required()

});