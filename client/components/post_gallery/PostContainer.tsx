import React, { Suspense } from "react";
import { PostArchive } from "./PostArchive";
import IBaseResponseReadlist from "@/interfaces/base/baseResponseReadList.interface";
import IYazilar from "@/interfaces/post/yazilar.interface";
import Container from "../container";
const PostContainer = ({
  params,
  posts
}: {
  params: any;
  posts: IBaseResponseReadlist<IYazilar>;
}) => {
  return (
    <>
      <Container className="relative">
        <h1 className="text-center text-3xl font-semibold uppercase tracking-tight dark:text-white lg:text-4xl lg:leading-snug">
          {params.join(" ")}
        </h1>
        <div className="text-center">
          <p className="mt-2 text-lg capitalize">
            {params.join(" ")} Trafik kaza haberleri
          </p>
        </div>
        <PostArchive posts={posts} />
      </Container>
    </>
  );
};

export default PostContainer;
