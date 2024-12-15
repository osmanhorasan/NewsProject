import { Suspense } from "react";
import Container from "@/components/container";
import Loading from "@/components/loading";
import { getPosts } from "@/services/posts/posts.service";
import Archive from "./archive";

export const dynamic = "force-dynamic";

export const runtime = "edge";

export default async function ArchivePage({ searchParams }) {



  try {
    

    
    // Fetch the current page from the query parameters, defaulting to 1 if it doesn't exist
    const page = searchParams.page;
    const pageIndex = parseInt(page, 10) || 1;

    // Set the number of posts to be displayed per page
    const POSTS_PER_PAGE = 6;

    // Define the parameters for fetching posts based on the current page
    const params = {
      page: (pageIndex - 1) * POSTS_PER_PAGE,
      size: pageIndex * POSTS_PER_PAGE
    };

    const posts = await getPosts({
      page: params.page || 1,
      size: params.size || 2,
      filters: {},
    });

    if(!posts.isOk) return <></>
    // Check if the current page is the first or the last
    const isFirstPage = pageIndex < 2;
    const isLastPage = posts.items.length < POSTS_PER_PAGE;


      return (
        <>
          <Container className="relative">
            <h1 className="text-center text-3xl font-semibold tracking-tight dark:text-white lg:text-4xl lg:leading-snug">
              Arşiv
            </h1>
            <div className="text-center">
              <p className="mt-2 text-lg">
              Şimdiye kadar yazdığımız tüm yazıları görün.
              </p>
            </div>
            <Suspense
              key={searchParams.page || "1"}
              fallback={<Loading />}>
              <Archive   isFirstPage={isFirstPage} isLastPage={isLastPage} pageIndex={pageIndex} posts={posts} />
            </Suspense>
          </Container>
        </>
      );
  } catch (error) {
    console.error("Error fetching posts:", error);
    return <p>Yazılar yüklenirken bir hata oluştu.</p>;
  }
}


// export const revalidate = 60;
