import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import IYazilar from "@/interfaces/post/yazilar.interface";
import VideoPlayer from "@/components/ui/videoPlayer";
import Container from "@/components/container";
import {
  processHtmlContent,
  renderHtmlContentSSR
} from "@/utils/htmlRenderer";
import SocialMedia from "../ui/socialmedia";
import { CategoryLabel } from "../blog/category";
import { DateTime } from "../ui/time";
import { parseISO } from "date-fns";
import { tr } from "date-fns/locale";

export const PostDetails = ({
  post,
  loading
}: {
  post: IYazilar;
  loading: boolean;
}) => {
  if (!loading && !post) {
    notFound();
  }

  const images = post?.ana_dosya
    ? JSON.parse(post.ana_dosya)[0]
    : null;

  const videoUrl = post.videourl || null;

  return (
    <div className="mx-auto max-w-screen-md p-3 md:p-0">
      <Container className="flex items-center gap-10">
        <CategoryLabel
          isKategori={false}
          locations={post.path.split("/")}
        />
        <div className="text-xs text-gray-400 dark:text-gray-400">
          {/* <PostListAuthor author={author} /> */}
          <DateTime
            className={""}
            date={parseISO(post?.published ?? post.created_at)}
            locale={tr}
          />
        </div>
      </Container>
      <Container className="!pt-0">
        <div className="mx-auto">
          <div className="flex justify-center">
            {/* <LocationsLabel categories={post.categories} /> */}
          </div>

          <h1 className="mb-3 mt-2 text-wrap break-words text-start text-3xl font-semibold tracking-tight  md:p-0 lg:text-4xl lg:leading-snug">
            {post?.baslik}
          </h1>
          <div className="mx-auto text-wrap break-words">
            {post?.ozet && renderHtmlContentSSR(post.ozet)}
          </div>
        </div>
      </Container>

      <Container className="!pt-0">
        <div className="relative z-0 mx-auto aspect-video overflow-hidden">
          {images && (
            <Image
              src={`${process.env.NEXT_API_FILES_URL}/${images}`}
              alt={`${post?.slug}-post-main-image` || "Thumbnail"}
              loading="eager"
              fill
              sizes="100%"
              className="rounded-md"
            />
          )}
        </div>
      </Container>

      <Container>
        <article className="mx-auto">
          <div className="mx-auto text-wrap break-words">
            {post?.icerik && processHtmlContent(post.icerik)}
          </div>
          {videoUrl && (
            <VideoPlayer
              videoUrl={videoUrl}
              className="my-10 aspect-video h-full w-full"
            />
          )}
          {/* <div className="mb-7 mt-7 flex justify-center">
            <Link
              href={`/${post.path}`}
              className="bg-brand-secondary/20 rounded-full px-5 py-2 text-sm text-blue-600 dark:text-blue-500">
              ← Tüm Haberleri Gör
            </Link>
          </div> */}
          {/* {post.author && <AuthorCard author={post.author} />} */}
        </article>
      </Container>
      <Container>
        <article className="mx-auto ">
          <SocialMedia />
        </article>
      </Container>
    </div>
  );
};
