import React from "react";
import BannerSec from "../../components/protfolio/bannersec";
import ProjectsSec from "../../components/protfolio/projectssec";
import GridSec from "../../components/protfolio/gridsec";
import { Helmet } from "react-helmet-async";
const ProtFolio = () => {
  return (
    <div>
      <Helmet>
        <title>
          Paval Software Portfolio | Innovative & Sustainable Web & App Work
        </title>
        <meta
          name="description"
          content="Explore Paval Software’s portfolio: innovative, eco-minded web & mobile apps delivering AI-driven digital excellence for businesses in Coimbatore."
        />
        <meta
          name="keywords"
          content="Innovative Web & Mobile Projects, Sustainable Digital Solutions Showcase, AI-Enhanced App Development Portfolio, Creative UI/UX Case Studies, Coimbatore IT Portfolio, Web & App Case Studies Coimbatore, Sustainable Software Projects Coimbatore"
        />
        <link rel="canonical" href="https://www.pavalsoftware.com/portfolio" />
      </Helmet>
      <BannerSec />
      <ProjectsSec />
      <GridSec />
    </div>
  );
};

export default ProtFolio;
