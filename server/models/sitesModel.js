import { Schema, model } from 'mongoose';
import Joi from 'joi';

// Mongoose schema
const sitesSchema = new Schema({
  name: { type: String, required: true },
  url: { type: String, required: true },
  image: { type: String, required: true },
  score: { type: Number, required: true }
});

export const SiteModel = model('sites', sitesSchema);

// Joi validation schema
const siteJoiSchema = Joi.object({
  name: Joi.string().min(2).required(),
  url: Joi.string().min(5).max(200).required(),
  image: Joi.string().min(5).max(300).required(),
  score: Joi.number().min(0).max(10).required()
});

// Validation function
export const validateSite = (site) => siteJoiSchema.validate(site);

