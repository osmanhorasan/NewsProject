import Image from "next/image";
import Link from "next/link";
import { cx } from "@/utils/all";
import { parseISO, format } from "date-fns";
import { PhotoIcon } from "@heroicons/react/24/outline";
import IYazilar from "@/interfaces/post/yazilar.interface";
import { tr } from "date-fns/locale";
import { DateTime } from "../ui/time";

const PostList = ({
  post,
  aspect,
  minimal,
  pathPrefix,
  preloadImage,
  fontSize,
  fontWeight
}: {
  post: IYazilar;
  aspect?: any;
  minimal?: any;
  pathPrefix?: any;
  preloadImage?: any;
  fontSize?: any;
  fontWeight?: any;
}) => {
  if (!post) return <>Veri Hatası</>;

  const images = JSON.parse(post.ana_dosya)[0];
  return (
    <div
      className={cx(
        "group flex cursor-pointer flex-col space-y-3 px-3",
        minimal && " grid gap-5 md:grid-cols-[2fr_1fr]"
      )}>
      <div
        className={cx(
          "overflow-hidden rounded-sm bg-gray-100 dark:bg-gray-800"
        )}>
        <Link
          className={cx(
            "relative block",
            aspect === "landscape"
              ? "aspect-video"
              : aspect === "custom"
                ? "aspect-video"
                : "aspect-video"
          )}
          href={`/${post.path}/${post.slug}`}>
          {images ? (
            <Image
              src={`${process.env.NEXT_API_FILES_URL}/${images}`}
              alt={`${post.slug}-img` || "Thumbnail"}
              fill
              sizes="(max-width: 768px) 30vw, 33vw"
              className="rounded-md"
            />
          ) : (
            <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-gray-200">
              <PhotoIcon />
            </span>
          )}
        </Link>
      </div>

      <div className={cx("flex flex-col")}>
        {/* <LocationsLabel locations={locations} nomargin={minimal} /> */}
        <h2
          className={cx(
            "mt-2  font-semibold leading-snug tracking-tight    dark:text-white",
            aspect === "landscape"
              ? "lg:text-3xl"
              : aspect === "custom"
                ? "lg:text-xl"
                : "lg:text-text-lg",
            "font-semibold"
          )}
          title={post.baslik}>
          <Link href={`/${post.path}/${post.slug}`}>
            {post.baslik}
          </Link>
        </h2>

        <div>
          {post.ozet && (
            <p className="mt-2 line-clamp-3 text-base text-gray-500 dark:text-gray-400">
              <Link href={`/${post.path}/${post.slug}`}>
                {post.ozet}
              </Link>
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center space-x-3 text-xs text-gray-400 dark:text-gray-400">
          {/* <PostListAuthor author={author} /> */}
          <span className="">Yayınlanma Tarihi:</span>
          <DateTime
            className={""}
            date={parseISO(post?.published ?? post.created_at)}
            locale={tr}
          />
        </div>
      </div>
    </div>
  );
};

export default PostList;
