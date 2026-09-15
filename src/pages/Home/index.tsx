import Hero from "../../components/Hero";
import AboutPreview from "../../components/AboutPreview";
import Currently from "../../components/Currently";
import FeaturedWork from "../../components/FeaturedWork";
import Skills from "../../components/Skills";
import ExperiencePreview from "../../components/ExperiencePreview";
import ConnectCTA from "../../components/ConnectCTA";

function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Currently />
      <FeaturedWork />
      <Skills />
      <ExperiencePreview />
      <ConnectCTA />
    </>
  );
}

export default Home;