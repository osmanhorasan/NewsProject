import IYazarlar from '@/interfaces/author/yazarlar.interface'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function PostListAuthor({ author }: { author: IYazarlar }) {
    return (
        <Link href={`/author/${author?.slug}`}>
            <div className="flex items-center gap-3">
                <div className="relative h-5 w-5 flex-shrink-0">
                    {author && (
                        <Image
                            src={`${process.env.NEXT_API_FILES_URL}/${author.file}`}
                            alt={author?.slug}
                            className="rounded-full object-cover"
                            fill
                            sizes="20px"
                        />
                    )}
                </div>
                <span className="truncate text-sm">
                    {author?.adsoyad}
                </span>
            </div>
        </Link>
    )
}
