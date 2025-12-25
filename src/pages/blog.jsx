import React from "react";
import BannerSec from "../components/blog/bannersec";
import BlogSec from "../components/blog/blogsec";
import { Helmet } from "react-helmet-async";
const Blog = () => {
  return (
    <div>
      <Helmet>
        <title>Paval Software Blog | AI Marketing Tips & Business Growth</title>
        <meta
          name="description"
          content="Explore the Paval Software blog for expert AI marketing strategies, trends & tips—driving digital growth for businesses in Coimbatore and beyond."
        />
        <meta
          name="keywords"
          content="AI Marketing Guide, Digital Marketing Tips, Business Growth Strategies, Expert Marketing Trends"
        />
        <link rel="canonical" href="https://www.pavalsoftware.com/blog" />
      </Helmet>
      <BannerSec />
      <BlogSec />
    </div>
  );
};

export default Blog;
