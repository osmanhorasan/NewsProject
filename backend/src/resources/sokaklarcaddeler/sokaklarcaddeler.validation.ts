import Joi from 'joi';

const create = Joi.object({
    sokak_cadde_title: Joi.string().required(),
    sokak_cadde_mahallekey: Joi.number().required(),
    sokak_cadde_aciklama: Joi.string().required(),
    sokak_cadde_slug: Joi.string().required(),
});

export default { create };
