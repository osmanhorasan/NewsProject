import Pagination from "@/components/blog/pagination";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";
import Post from "./PostList";

export const PostArchive = ({
  posts
}: {
  posts: IBaseResponseReadlist<IYazilar>;
}) => {
  return (
    <>
      {/* {posts && posts?.isOk && (
        <div className="flex h-40 items-center justify-center">
          <span className="text-lg text-gray-500">

          </span>
        </div>
      )} */}
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
        {posts.items.map(post => (
          <Post key={post.id} post={post} aspect="table" />
        ))}
      </div>
    </>
  );
};
