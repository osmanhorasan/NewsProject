import Joi from 'joi';

const create = Joi.object({
    ulke_kodu: Joi.string().required(),
    ulke_title: Joi.string().required(),
    ulke_alan_kodu: Joi.string().required(),
    ulke_aciklama: Joi.string().required(),
});

export default { create };
