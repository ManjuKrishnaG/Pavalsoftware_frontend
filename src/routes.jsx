import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import NavBar from "./pages/layout/navbar";
import Footer from "./pages/layout/footer";
import WebSiteDevelopment from "./pages/Services/WebSiteDevelopment";
import Portfolios from "./pages/protfolio/protfolio";
import About from "./pages/about";
import Blog from "./pages/blog";
import BlogDetail from "./components/blog/blogDetail";
import AppDevelopment from "./pages/Services/AppDevelopment";
import UiUx from "./pages/Services/UiUx";
import HirePythonDev from "./pages/Hire/HirePythonDev";
import Contact from "./pages/Contact";
import GameDevelopment from "./pages/Services/game development";
import PHPDevelopment from "./pages/Services/PhpDevelopment";
import IOSDevelopment from "./pages/Services/IosDevelopment";
import DevOpsDevelopment from "./pages/Services/Devops";
import MobileApplication from "./pages/Services/MobileApplication";
import ECommerce from "./pages/Services/ECommerce";
import AI from "./pages/Services/AI";
import Iot from "./pages/Services/IOT";
import MLPage from "./pages/Services/ML";
import GenerativeAI from "./pages/Services/Generativeai";
import BlockChain from "./pages/Services/BlockChain";
import WordPress from "./pages/Services/WordPress";
import AWSCloud from "./pages/Services/AWSCloud";
import SEOPage from "./pages/Services/SEO";
import CRMTech from "./pages/Services/CRM";
import DigitalMarketing from "./pages/Services/DigitalMarketing";
import ContentWriting from "./pages/Services/ContentWriting";
import AndroidDevelopment from "./pages/Services/AndroidDevelopment";
import HireFullStackPage from "./pages/Hire/HireFullStack";
import HireMobileDevelopers from "./pages/Hire/HireMobileDeveloper";
import HireUIUX from "./pages/Hire/HireUIux";
import HireDigitalMarketing from "./pages/Hire/HireDm";
import HireQA from "./pages/Hire/HireQA";
import HireDevOps from "./pages/Hire/HireDevops";
import HireAndriodIOS from "./pages/Hire/HireAndriodIos";
import HireFlutterPage from "./pages/Hire/HireFlutter";
import HireJavaPage from "./pages/Hire/HireJava";
import HireAIPage from "./pages/Hire/HireAI";
import HireDataScientist from "./pages/Hire/HireDataScientist";
import HireReactAngular from "./pages/Hire/HireReactangular";
import HireNavtivePHP from "./pages/Hire/HireNativephp";
import Privacy from "./pages/privacypolicy/privacypolicy";
import TermsAndConditions from "./pages/privacypolicy/terms";
import CloudComputingMain from "./pages/Services/CloudComputing";
import CyberSecurity from "./pages/Services/cybersecurity";
import HireCyberPage from "./pages/Hire/HireCyber";

function AppRoutes() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:title" element={<BlogDetail />} />
        <Route path="/portfolio" element={<Portfolios />} />
        <Route path="/contact-us" element={<Contact />} />

        <Route
          path="/services/website-development"
          element={<WebSiteDevelopment />}
        />
        <Route
          path="/services/game-development"
          element={<GameDevelopment />}
        />
        <Route path="/services/php-development" element={<PHPDevelopment />} />
        <Route path="/services/ios-development" element={<IOSDevelopment />} />
        <Route path="/services/devops" element={<DevOpsDevelopment />} />
        <Route
          path="/services/mobile-application"
          element={<MobileApplication />}

        />
        <Route path="/services/e-commerce" element={<ECommerce />} />
        <Route path="/services/artificial-intelligence-ai" element={<AI />} />
        <Route path="/services/internet-of-things-iot" element={<Iot />} />
        <Route path="/services/machine-learning" element={<MLPage />} />
        <Route path="/services/generative-ai" element={<GenerativeAI />} />
        <Route path="/services/block-chain" element={<BlockChain />} />
          <Route path="/services/aws-cloud" element={<AWSCloud />} />
        <Route path="/services/wordpress" element={<WordPress />} />
         <Route path="/services/search-engine-optimization-seo" element={<SEOPage />} />
          <Route path="/services/crm" element={<CRMTech />} />
           <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/services/content-writing" element={<ContentWriting />} />
             <Route path="/services/android" element={<AndroidDevelopment />} />
        <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/services/ui-ux-development" element={<UiUx />} />
       <Route path="/services/cloud-computing" element={<CloudComputingMain />} />
       <Route path="/services/cyber-security" element={<CyberSecurity />} />


        <Route path="/hire/hire-python-developer" element={<HirePythonDev />} />
         <Route path="/hire/hire-fullstack-developers" element={<HireFullStackPage />} />
          <Route path="/hire/hire-mobile-developers" element={<HireMobileDevelopers />} />
           <Route path="/hire/hire-ui-ux-developers" element={<HireUIUX />} />
            <Route path="/hire/hire-digital-marketing" element={<HireDigitalMarketing />} />
             <Route path="/hire/hire-quality-analyst" element={<HireQA />} />
             <Route path="/hire/hire-devops" element={<HireDevOps />} />
             <Route path="/hire/hire-android-ios" element={<HireAndriodIOS />} />
             <Route path="/hire/hire-quality-analyst" element={<HireQA />} />
             <Route path="/hire/hire-flutter-developers" element={<HireFlutterPage />} />
             <Route path="/hire/hire-java-developers" element={<HireJavaPage />} />
             <Route path="/hire/hire-ai-developers" element={<HireAIPage />} />
             <Route path="/hire/hire-data-scientist" element={<HireDataScientist />} />
             <Route path="/hire/hire-react-angular" element={<HireReactAngular />} />
             <Route path="/hire/hire-native-php" element={<HireNavtivePHP />} />
              <Route path="/hire/hire-cyber-security" element={<HireCyberPage />} />

              <Route path="/privacy-policy" element={<Privacy />} />
               <Route path="/terms-conditions" element={<TermsAndConditions />} />
      </Routes>
      <Footer />
    </>
  );
}

export default AppRoutes;
