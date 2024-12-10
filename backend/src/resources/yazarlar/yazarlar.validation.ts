import Joi from 'joi';

const create = Joi.object({
    adsoyad: Joi.string().required(),
    slug: Joi.string().required(),
    file: Joi.string().required(),
    biyografi: Joi.string().required(),
});

export default { create };
