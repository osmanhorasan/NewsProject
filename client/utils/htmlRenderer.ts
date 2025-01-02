import React from "react";
import parse from "html-react-parser";
import { htmlToText } from "html-to-text";

/**
 * HTML stringini SSR ve istemci tarafında işleyebilen bir fonksiyon.
 * @param htmlString İşlenecek HTML stringi
 * @returns React elementleri
 */
export function renderHtmlContentSSR(
  htmlString: string | undefined
): React.ReactNode {
  if (!htmlString) return null;

  // `html-react-parser` kullanarak HTML stringini React elementlerine çeviriyoruz
  return parse(htmlString);
}

/**
 * HTML içeriğini metne çevirip işleyen fonksiyon.
 */
export function processHtmlContent(htmlString: string | undefined): string | null {
  if (!htmlString) return null;

  // `html-to-text` kullanarak HTML içeriğini metne çeviriyoruz
  const textContent = htmlToText(htmlString);

  // Metni istediğiniz şekilde işleyin
  const words = textContent.split(" ");
  return words.slice(40, words.length - 1).join(" ");
}

// Kullanım örneği:
// const processedContent = post?.icerik && processHtmlContent(post.icerik);
