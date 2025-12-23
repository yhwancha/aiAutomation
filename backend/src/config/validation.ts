import * as Joi from 'joi';

export const validationSchema = Joi.object({
  PORT: Joi.number().default(3000),

  WORDPRESS_BASE_URL: Joi.string().uri().required(),
  WORDPRESS_USERNAME: Joi.string().required(),
  WORDPRESS_APP_PASSWORD: Joi.string().required(),

  GEMINI_API_KEY: Joi.string().required(),

  OPENAI_API_KEY: Joi.string().required(),
  OPENAI_MODEL: Joi.string().default('gpt-4o-mini'),
});

