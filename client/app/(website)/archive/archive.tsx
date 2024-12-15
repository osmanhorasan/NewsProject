import PostList from "@/components/post/postlist";
import Pagination from "@/components/blog/pagination";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";


export default function Archive({ posts, pageIndex, isFirstPage, isLastPage }: { posts: IBaseResponseReadlist<IYazilar>, pageIndex: number, isFirstPage: boolean, isLastPage: boolean }) {
 return (
    <>
      {posts && posts?.isOk && (
        <div className="flex h-40 items-center justify-center">
          <span className="text-lg text-gray-500">
             
          </span>
        </div>
      )}
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
        {posts.items.map(post => (
          <PostList key={post.id} post={post} aspect="table" />
        ))}
      </div>

      <Pagination
        pageIndex={pageIndex}
        isFirstPage={isFirstPage}
        isLastPage={isLastPage}
      />
    </>
  );
}
