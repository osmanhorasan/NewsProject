"use client";
import React, { useState, useRef } from 'react';
import JoditEditor from 'jodit-react';
import PostProperties from './postProperties/PostProperties';
import { uploadFiles } from '@/services/uploadFiles.service';
import { createPost } from '@/services/posts/posts.service';
import slugify from 'react-slugify';
import IYazilar from '@/interfaces/post/yazilar.interface';

const PostEdit = () => {
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [slug, setSlug] = useState('')


    const onsubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // Prevent page reload

        const formData = new FormData(event.currentTarget);
        const values = Object.fromEntries(formData.entries());
        values["icerik"] = content;

        // Create a new FormData object to handle file uploads
        const formDataFiles = new FormData();
        // Add each file from the 'ana_dosya' field to the new FormData object
        const files = formData.getAll("ana_dosya");
        files.forEach((file) => {
            if (file instanceof File) {
                formDataFiles.append("files", file);
            }
        });

        console.log(values)

        if (formDataFiles) {
            uploadFiles(formDataFiles).then(res => {
                // Konumları ve etiketleri doğru formatta JSON.stringify ile gönderiyoruz
                const konumlar = {
                    ulke: values["ulkeler"],
                    sehir: values["sehirler"],
                    ilce: values["ilceler"],
                    mahalle: values["mahalleler"],
                    sokakcadde: values["sokaklarcaddeler"],
                };

                // JSON.stringify ile dönüştürülüp backend'e gönderilecek
                const postData: IYazilar = {
                    ana_dosya: JSON.stringify(res), // Dosyaları JSON formatında gönderiyoruz
                    icerik: values["icerik"].toString(),
                    baslik: values["baslik"].toString(),
                    slug: slug, // Slug düzgün bir şekilde işlenmiş mi?
                    ozet: values["ozet"].toString(),
                    yazar_id: 1, // Yazar id sabit olarak 1
                    published: new Date(values["published"].toString()).toISOString(), // ISO formatta tarih gönderiyoruz
                    onecikar: values["published"] ? 1 : 0, // Eğer tarih varsa, `onecikar` 1 olur
                    konumlar: JSON.stringify(konumlar), // Konumları JSON formatında gönderiyoruz
                    etiketler: JSON.stringify(["Kayseri", "Kaza", "Haber", "Otomobil"]), // Etiketler sabit, JSON formatında gönderiliyor
                    kategori: values["videourl"] && values["videourl"].toString().length > 0 ? 1 : 0,
                    videourl: values["videourl"]
                };

                // Veriyi backend'e gönderiyoruz
                createPost(postData).then(() => {
                    window.location.reload(); // Başarılı olduğunda sayfayı yenileyelim
                }).catch(err => {
                    console.error("Post creation failed", err); // Hata mesajlarını daha iyi loglayalım
                });
            });

        }
    };

    return (
        <form action="" onSubmit={onsubmit} className='relative grid grid-cols-[1fr_minmax(150px,200px)] p-5 gap-5'>
            <div className='flex flex-col gap-3'>
                <div>
                    <label htmlFor="baslik">Başlık</label>
                    <input type="text" name="baslik" id="baslik" className='w-full border h-[38px] px-2' onChange={(e) => setSlug(slugify(e.target.value))} />
                </div>
                <div>
                    <label htmlFor="ozet">Ön Yazı</label>
                    <textarea name="ozet" id="ozet" className='w-full border  px-2'></textarea>
                </div>
                <div>
                    <label htmlFor="slug">Slug</label>
                    <input disabled type="text" name="slug" id="slug" value={slug} className='w-full border h-[38px] px-2' />
                </div>
                <div>
                    <label htmlFor="published">Yazar ID</label>
                    <input type="datetime-local" name="published" id="published" className='w-full border h-[38px] px-2' />
                </div>
                <div className='hidden'>
                    <label htmlFor="yazar_id">Yazar ID</label>
                    <input type="number" name="yazar_id" id="yazar_id" className='w-full border h-[38px] px-2' />
                </div>
                <div>
                    <label htmlFor="videourl">Video URL</label>
                    <input type="text" name="videourl" id="videourl" className='w-full border h-[38px] px-2' />
                </div>
                <div>
                    <label htmlFor="ana_dosya">Ana Dosya</label>
                    <input type="file" name="ana_dosya" id="ana_dosya" className='w-full border  p-1' multiple />
                </div>
                <div className='flex gap-2 items-center'>
                    <input type="checkbox" name="onecikar" id="onecikar" className='h-5' />
                    <label htmlFor="onecikar">Öne Çıkar</label>
                </div>
                <div>
                    <JoditEditor
                        ref={editor}
                        value={content}
                        config={{ readonly: false }}
                        onBlur={(newContent) => setContent(newContent)} // Update content on blur
                    />
                </div>
            </div>
            <PostProperties />
            <div>
                <button type="submit" className="btn btn-primary">Gönder</button>
            </div>
        </form>
    );
};

export default PostEdit;
