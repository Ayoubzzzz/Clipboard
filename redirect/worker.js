// Short link: sends clipy.cc/<anything> to the clipboard site, keeping the path and query.
// The browser carries the #ROOMCODE part over on its own.
const TARGET = "https://clipboard.quartierlabs.com";

export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(TARGET + url.pathname + url.search, 301);
  },
};
