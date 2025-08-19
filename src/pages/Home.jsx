import {
  AboutSectionHome,
  Footer,
  Hero,
  Navbar,
  CategoryInHome,
} from "../components";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSectionHome />
      <CategoryInHome />
      <Footer />
    </div>
  );
};

export default Home;
