import { HTTPResponse } from "../_libs/h3+rou3+srvx.mjs";
// #nitro/virtual/renderer-template
var rendererTemplate = () => new HTTPResponse("\r\n<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"UTF-8\" />\r\n\r\n    <meta\r\n      name=\"viewport\"\r\n      content=\"width=device-width, initial-scale=1.0\"\r\n    />\r\n\r\n    <meta name=\"theme-color\" content=\"#0D1117\" />\r\n\r\n    <meta\r\n      name=\"description\"\r\n      content=\"DevBoard is a modern GitHub developer dashboard to explore profiles, repositories, statistics and developer activity.\"\r\n    />\r\n\r\n    <meta name=\"robots\" content=\"index, follow\" />\r\n\r\n    <title>DevBoard — GitHub Developer Dashboard</title>\r\n\r\n    <link\r\n      rel=\"icon\"\r\n      type=\"image/webp\"\r\n      href=\"/favicon.webp\"\r\n    />\r\n    <script type=\"module\" crossorigin src=\"/assets/index-CUsxmsRP.js\"><\/script>\n    <link rel=\"stylesheet\" crossorigin href=\"/assets/index-C9KuKvNh.css\">\n  </head>\r\n\r\n  <body>\r\n    <div id=\"root\"></div>\r\n\r\r\n  </body>\r\n</html>\r\n", { headers: { "content-type": "text/html; charset=utf-8" } });
// node_modules/nitro/dist/runtime/internal/routes/renderer-template.mjs
function renderIndexHTML(event) {
	return rendererTemplate(event.req);
}
export { renderIndexHTML as default };
