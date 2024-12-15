import Link from "next/link";
import Container from "@/components/container";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";
import PostList from "@/components/post/postlist";

export default function Post({ posts }: { posts: IBaseResponseReadlist<IYazilar> }) {
  return (
    <>
      {posts.isOk && (
        <Container large={true} className="flex gap-16 flex-col">
          <div className="grid gap-10 lg:grid-cols-1 lg:gap-10 ">
            {posts.items.slice(0, 1).map(post => (
              <PostList
                key={post.id}
                post={post}
                aspect="landscape"
                preloadImage={true}
                minimal={true}
              />
            ))}
          </div>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-10 ">
            {posts.items.slice(1, 3).map(post => (
              <PostList
                key={post.id}
                post={post}
                aspect="custom"
                preloadImage={true}
                minimal={false}
              />
            ))}
          </div>
          <div className="mt-10 grid gap-10  lg:gap-10 lg:grid-cols-3 ">
            {posts.items.slice(2, 14).map(post => (
              <PostList key={post.id} post={post} aspect="table" minimal={false} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/archive"
              className="relative inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-2 pl-4 text-sm font-medium text-gray-500 hover:bg-gray-50 focus:z-20 disabled:pointer-events-none disabled:opacity-40 dark:border-gray-500 dark:bg-gray-800 dark:text-gray-300">
              <span>View all Posts</span>
            </Link>
          </div>
        </Container>
      )}
    </>
  );
}
