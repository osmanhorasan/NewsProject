import Joi from 'joi';

const create = Joi.object({
    sehir_ulkekey: Joi.number().required(),
    sehir_title: Joi.string().required(),
    sehir_key: Joi.number().required(),
    sehir_aciklama: Joi.string().required(),
    sehir_slug: Joi.string().required(),
});

export default { create };
