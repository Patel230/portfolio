// www.lakshmanp.com sends people to the same page on lakshmanp.com.
export default {
  fetch(request) {
    // Change the parts of the address instead of building a new one from the path:
    // with a path like //example.com, a new one could lead to another site.
    const url = new URL(request.url)
    url.protocol = 'https:'
    url.hostname = 'lakshmanp.com'
    url.port = ''
    return Response.redirect(url.href, 301)
  }
}
