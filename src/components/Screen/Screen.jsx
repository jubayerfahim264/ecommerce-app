import Hero from "./Hero/Hero";
import TopSell from "./TopSelling/TopSell";
import Footer from "./Footer/Footer";
import FeaturedCourse from "./FeatredCourse/FeaturedCourse";
const Screen = () => {
  return (
    <>
      <div>
        <Hero />
        <TopSell />
        <FeaturedCourse />
        <Footer />
      </div>
    </>
  );
};
export default Screen;
