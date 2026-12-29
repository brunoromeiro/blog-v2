import rss from '@astrojs/rss';
import { getPosts, href, siteName, siteDescription } from '../lib/site';
import type { APIContext } from 'astro';
export async function GET(context: APIContext) {
  return rss({ title: siteName, description: siteDescription, site: context.site!,
    items: (await getPosts()).map(post => ({ title: post.data.title, description: post.data.description,
      pubDate: post.data.pubDate, link: href(`blog/${post.id}/`) })), customData: '<language>pt-br</language>' });
}
