import React from "react";
import ReachUs from "../../components/Hire/HireDeveops/ReachUs";
import FaqSection from "../../components/Hire/HireDeveops/FaqSection";
import HireDeveopsHero from "../../components/Hire/HireDeveops/HireDeveopsHero";
import HireDeveopsIntro from "../../components/Hire/HireDeveops/HireDeveopsIntro";
import HireDevOpsWhy from "../../components/Hire/HireDeveops/HireDeveopsWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireDevOps = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert DevOps Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire skilled DevOps developers from Paval Software for CI/CD pipelines, infrastructure automation (IaC), containerization, Kubernetes, monitoring, and cloud orchestration. Secure, scalable, and efficient DevOps solutions."
        />
        <meta
          name="keywords"
          content="Hire DevOps Developers, DevOps Services India, CI/CD Pipeline Experts, Infrastructure as Code (IaC) Engineers, Kubernetes & Docker Specialists, Cloud DevOps Engineers, DevOps Outsourcing, Monitor & Automate DevOps, Hire Jenkins Pipeline Developer, Scalable DevOps Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-devops"
        />
      </Helmet>

      <HireDeveopsHero />
      <HireDeveopsIntro />
      <HireDevOpsWhy />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireDevOps;
