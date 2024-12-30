export function getTextFromHtml(htmlString: string) {
  let parser = new DOMParser();
  let doc = parser.parseFromString(htmlString, "text/html");
  return doc.body.textContent || doc.body.innerText;
}
