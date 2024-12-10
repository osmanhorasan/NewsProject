import Joi from 'joi';

const create = Joi.object({
    baslik: Joi.string().required(),
    slug: Joi.string().required(),
    ozet: Joi.string().required(),
    yazar_id: Joi.number().required(),
    ana_dosya: Joi.string().required(),
    published: Joi.date().required(),
    onecikar: Joi.boolean().required(),
    icerik: Joi.string().required(),
    konumlar: Joi.string().required(),
    etiketler: Joi.string().required(),
});

export default { create };
