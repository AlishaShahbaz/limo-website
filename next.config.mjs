import { site } from './lib/site.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page here is static content, so Next prerenders them all at build
  // time. Google receives finished HTML, exactly as it did from the old
  // hand-written files.
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  /* ONE SITE, ONE ADDRESS.

     Vercel keeps serving the project on its own hostnames as well as the real
     domain: limo-website-seven.vercel.app was still returning the full site
     with "index, follow" after the domain was connected, and Vercel also
     mints per-deployment and per-branch *.vercel.app URLs that cannot all be
     removed in project settings. Each one is a second copy of every page.

     The canonical tag already points home, and Google usually consolidates on
     that alone - but a redirect is the instruction rather than the hint, and
     it costs nothing. This catches every vercel.app hostname, including the
     generated ones, and sends it to the same path on the real domain in a
     single hop.

     The destination is read from lib/site.js, so it follows whatever the
     canonical domain is set to there and cannot drift out of step with the
     canonical tags. */
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?<vercelHost>.*\\.vercel\\.app)' }],
        destination: `${site.url}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
