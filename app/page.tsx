import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionTitle } from "@/components/SectionTitle";
import { Benefits } from "@/components/Benefits";
import { Video } from "@/components/Video";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";

import { benefitOne, benefitTwo } from "@/components/data";
import Featuredskills from "@/components/FeaturedSkills";
import { Navbar } from "@/components/Navbar";
import About from "@/components/about/boute";
export default function Home() {
  return (
    <>
      <Container>
        <Navbar/>
        <Hero />
        <Featuredskills />
        <About/>
      </Container>
    </>
  );
}
