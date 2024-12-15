import { getPosts } from "@/services/posts/posts.service";
import HomePage from "./home";
import { getAuthors } from "@/services/author/author.service";

export default async function IndexPage() {
  try {
    const posts = await getPosts({
      page: 1,
      size: 10,
      filters: {},
    });
    
    return <HomePage posts={posts} />;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return <p>Yazılar yüklenirken bir hata oluştu.</p>;
  }
}
