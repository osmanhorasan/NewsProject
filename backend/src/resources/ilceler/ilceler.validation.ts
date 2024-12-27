import Joi from 'joi';

const create = Joi.object({
    ilce_sehirkey: Joi.number().required(),
    ilce_title: Joi.string().required(),
    ilce_key: Joi.number().required(),
    ilce_aciklama: Joi.string().required(),
    ilce_slug: Joi.string().required(),
});

export default { create };
