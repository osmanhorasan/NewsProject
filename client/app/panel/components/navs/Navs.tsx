"use client"
import { ArrowRightIcon } from '@sanity/icons'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { current } from 'tailwindcss/colors'

const Navs = () => {
    const path = usePathname()



    const navigation = [
        { id: 0, name: 'Yazılar', href: 'panel/post', current: path.split("/")[path.split("/").length - 1] == 'post' },
        { id: 1, name: 'Etiketler', href: 'panel/tags', current: path.split("/")[path.split("/").length - 1] == 'tags' },
        { id: 2, name: 'Kategoriler', href: 'panel/categories', current: path.split("/")[path.split("/").length - 1] == 'categories' },
        { id: 3, name: 'Site Ayarları', href: 'panel/settings', current: path.split("/")[path.split("/").length - 1] == 'settings' },
        { id: 4, name: 'Kullanıcı Ayarları', href: 'panel/authors', current: path.split("/")[path.split("/").length - 1] == 'authors' },
    ]


    return (
        <div className='border-r grid grid-rows-[auto_1fr_auto]'>
            <h1 className=' border-b p-3 font-semibold'>Menuler</h1>

            <nav className='flex flex-col  py-3'>
                {navigation.map((nav) =>
                    <Link key={nav.id} className={`flex gap-5 justify-between items-center p-2 rounded-sm hover:bg-gray-200 ${nav.current && 'bg-gray-200'}`} href={nav.href}>
                        <span className='text-nowrap'>{nav.name}</span>
                        <ArrowRightIcon fontSize={34} />
                    </Link>


                )}
            </nav>
            <div className='bg-gray-100 border-t p-2 flex items-center gap-2'>
                <Image src={'https://picsum.photos/40/40'} alt={''} width={36} height={36} className='rounded-3xl' />
                <p className=''>İsim Soyisim</p>
            </div>
        </div>
    )
}

export default Navs
