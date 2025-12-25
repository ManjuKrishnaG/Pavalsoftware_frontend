import React from "react";
import YourPartner from "../../components/Services/BlockChain/YourPartner";
import WorkFlow from "../../components/Services/BlockChain/WorkFlow";
import UserExperience from "../../components/Services/BlockChain/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/BlockChain/ReachUs";
import FaqSection from "../../components/Services/BlockChain/FaqSection";
import BlockChainHero from "../../components/Services/BlockChain/BlockChainHero";
import BlockChainIntro from "../../components/Services/BlockChain/BlockChainIntro";
import { Helmet } from "react-helmet-async";
const BlockChain = () => {
  return (
    <>
    <Helmet>
        <title>Blockchain Development Services | Paval Software</title>
        <meta
          name="description"
          content="Paval Software offers transparent blockchain solutions, building smart contracts and decentralized applications to help your business grow."
        />
        <meta
          name="keywords"
          content="Blockchain development Coimbatore, Smart contract development, Decentralized applications, Transparent blockchain solutions, Paval Software blockchain services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/block-chain"
        />
      </Helmet>
      <BlockChainHero />
      <BlockChainIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default BlockChain;
