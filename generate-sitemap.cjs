const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream } = require("fs");

const SITE_URL = "https://www.pavalsoftware.com";

const links = [
  { url: "/", changefreq: "daily", priority: 1.0 },
  { url: "/about-us", changefreq: "monthly", priority: 0.8 },
  { url: "/blog", changefreq: "weekly", priority: 0.8 },
  { url: "/portfolio", changefreq: "monthly", priority: 0.7 },
  { url: "/contact-us", changefreq: "monthly", priority: 0.8 },

  { url: "/services/website-development", priority: 0.7 },
  { url: "/services/game-development", priority: 0.7 },
  { url: "/services/php-development", priority: 0.7 },
  { url: "/services/ios-development", priority: 0.7 },
  { url: "/services/devops", priority: 0.7 },
  { url: "/services/mobile-application", priority: 0.7 },
  { url: "/services/e-commerce", priority: 0.7 },
  { url: "/services/artificial-intelligence-ai", priority: 0.7 },
  { url: "/services/internet-of-things-iot", priority: 0.7 },
  { url: "/services/machine-learning", priority: 0.7 },
  { url: "/services/generative-ai", priority: 0.7 },
  { url: "/services/block-chain", priority: 0.7 },
  { url: "/services/aws-cloud", priority: 0.7 },
  { url: "/services/wordpress", priority: 0.7 },
  { url: "/services/search-engine-optimization-seo", priority: 0.7 },
  { url: "/services/crm", priority: 0.7 },
  { url: "/services/digital-marketing", priority: 0.7 },
  { url: "/services/content-writing", priority: 0.7 },
  { url: "/services/android", priority: 0.7 },
  { url: "/services/app-development", priority: 0.7 },
  { url: "/services/ui-ux-development", priority: 0.7 },
  { url: "/services/cloud-computing", priority: 0.7 },

  { url: "/hire/hire-python-developer", priority: 0.6 },
  { url: "/hire/hire-fullstack-developers", priority: 0.6 },
  { url: "/hire/hire-mobile-developers", priority: 0.6 },
  { url: "/hire/hire-ui-ux-developers", priority: 0.6 },
  { url: "/hire/hire-digital-marketing", priority: 0.6 },
  { url: "/hire/hire-quality-analyst", priority: 0.6 },
  { url: "/hire/hire-devops", priority: 0.6 },
  { url: "/hire/hire-android-ios", priority: 0.6 },
  { url: "/hire/hire-flutter-developers", priority: 0.6 },
  { url: "/hire/hire-java-developers", priority: 0.6 },
  { url: "/hire/hire-ai-developers", priority: 0.6 },
  { url: "/hire/hire-data-scientist", priority: 0.6 },
  { url: "/hire/hire-react-angular", priority: 0.6 },
  { url: "/hire/hire-native-php", priority: 0.6 },

  { url: "/privacy-policy", priority: 0.5 },
  { url: "/terms-conditions", priority: 0.5 },
];

(async () => {
  try {
    const stream = new SitemapStream({ hostname: SITE_URL });
    const writeStream = createWriteStream("./public/sitemap.xml");
    stream.pipe(writeStream);

    links.forEach((link) => stream.write(link));
    stream.end();

    await streamToPromise(stream);
    console.log(" Sitemap generated successfully!");
  } catch (err) {
    console.error(" Error generating sitemap:", err);
  }
})();
