import Container from "@/components/container";
import ThemeSwitch from "@/components/themeSwitch";
import Image from "next/image";
import VercelLogo from "../public/img/vercel.svg";
import SocialMedia from "./ui/socialmedia";

export default function Footer(props: any) {
  return (
    <>
      <Container>
        <article className="mx-auto ">
          <SocialMedia />
        </article>
      </Container>
      <Container className="mt-10 border-t border-gray-100 dark:border-gray-800">
        <div className="text-center text-sm">
          Copyright © {new Date().getFullYear()} {props?.copyright}.
          All rights reserved.
        </div>
        <div className="mt-1 flex justify-center gap-1 text-center text-sm text-gray-500 dark:text-gray-600">
          <span>
            {" "}
            Made by{" "}
            <a
              href="https://horasan.net"
              rel="noopener"
              target="_blank">
              osmanhorasan
            </a>
          </span>
          <span>&middot;</span>
          <span>
            {" "}
            <a
              href="https://github.com/osmanhorasan"
              rel="noopener"
              target="_blank">
              Github
            </a>
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="mt-5">
            <a
              href="https://news-blog-2ud6.vercel.app/"
              target="_blank"
              rel="noopener"
              className="relative block w-44">
              <Image
                src={VercelLogo}
                alt="Powered by Vercel"
                unoptimized={true}
                width="150"
                height="25"
              />
            </a>
          </div>
          <ThemeSwitch />
        </div>
        <Backlink />
      </Container>
    </>
  );
}

const Backlink = () => {
  return (
    <a
      href="#newssocial"
      target="_blank"
      rel="noopener"
      className="dark:bg-trueGray-900 dark:border-trueGray-700 dark:text-trueGray-300 fixed bottom-5 right-5 hidden  place-items-center space-x-2 rounded border border-gray-300 bg-white px-3 py-1 font-sans text-sm font-semibold text-gray-900 shadow-sm dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100">
      <span> News Social ↗</span>
    </a>
  );
};
