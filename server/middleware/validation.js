const Joi = require("joi");
const { BadRequestError } = require("../utils/customErrors");

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return next(new BadRequestError(error.details.map((d) => d.message).join(", ")));
  }
  return next();
};

const trackSchema = Joi.object({
  title: Joi.string().required().min(1).max(200),
  artist: Joi.string().required().min(1).max(200),
  genre: Joi.string().allow("").max(100),
  price: Joi.number().required().min(0),
  duration: Joi.string().allow("").max(20),
  featured: Joi.boolean(),
});

const eventSchema = Joi.object({
  title: Joi.string().required().min(1).max(200),
  description: Joi.string().allow("").max(2000),
  date: Joi.date().required(),
  time: Joi.string().allow("").max(50),
  venue: Joi.string().required().min(1).max(200),
  location: Joi.string().allow("").max(300),
  ticketLink: Joi.string().uri().allow("").max(500),
  featured: Joi.boolean(),
});

const artistSchema = Joi.object({
  name: Joi.string().required().min(1).max(200),
  bio: Joi.string().allow("").max(2000),
  genre: Joi.string().allow("").max(100),
  instagram: Joi.string().uri().allow("").max(500),
  twitter: Joi.string().uri().allow("").max(500),
  spotify: Joi.string().uri().allow("").max(500),
  soundcloud: Joi.string().uri().allow("").max(500),
  featured: Joi.boolean(),
});

const bookingSchema = Joi.object({
  name: Joi.string().required().min(1).max(200),
  email: Joi.string().email().required(),
  phone: Joi.string().allow("").max(20),
  eventType: Joi.string().required().min(1).max(200),
  date: Joi.date().required(),
  location: Joi.string().required().min(1).max(300),
  message: Joi.string().allow("").max(2000),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required().min(6),
});

module.exports = {
  validate,
  trackSchema,
  eventSchema,
  artistSchema,
  bookingSchema,
  loginSchema,
};
