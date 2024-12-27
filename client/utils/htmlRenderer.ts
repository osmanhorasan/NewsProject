import React from "react";
import parse from "html-react-parser";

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
