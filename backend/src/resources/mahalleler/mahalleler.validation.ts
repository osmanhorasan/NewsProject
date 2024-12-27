import Joi from 'joi';

const create = Joi.object({
    mahalle_ilcekey: Joi.number().required(),
    mahalle_title: Joi.string().required(),
    mahalle_key: Joi.number().required(),
    mahalle_aciklama: Joi.string().required(),
    mahalle_slug: Joi.string().required(),
});

export default { create };
