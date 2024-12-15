import Joi from 'joi';

const create = Joi.object({
    baslik: Joi.string().required(),
    slug: Joi.string().required(),
    ozet: Joi.string().required(),
    yazar_id: Joi.number().required(),
    ana_dosya: Joi.string().required(),
    published: Joi.string().required(),
    onecikar: Joi.number().required(),
    icerik: Joi.string().required(),
    konumlar: Joi.string().required(),
    etiketler: Joi.string().required(),
    kategori: Joi.number().required(),
    videourl: Joi.string().required(),
});

export default { create };
