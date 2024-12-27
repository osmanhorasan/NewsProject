import Joi from 'joi';

const create = Joi.object({
    baslik: Joi.string().required(),
    slug: Joi.string().optional(),
    ozet: Joi.string().required(),
    yazar_id: Joi.number().required(),
    ana_dosya: Joi.string().required(),
    published: Joi.string().required(),
    onecikar: Joi.number().required(),
    icerik: Joi.string().required(),
    path: Joi.string().required(),
    etiketler: Joi.string().required(),
    kategori: Joi.number().required(),
    videourl: Joi.string().optional(),
    ulke_id: Joi.number().required(),
    sehir_key: Joi.number().required(),
    ilce_key: Joi.number().required(),
    mahalle_key: Joi.number().required(),
    sokak_cadde_id: Joi.number().required(),
});

export default { create };
