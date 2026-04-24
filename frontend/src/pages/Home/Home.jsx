import HeroImage1 from "../../assets/images/handprinted.png";
import HeroImage2 from "../../assets/images/menfashion.png";
import carousel1 from "../../assets/images/carousel/carousel1.png";
import carousel2 from "../../assets/images/carousel/carousel2.png";
import carousel3 from "../../assets/images/carousel/carousel3.png";
import carousel4 from "../../assets/images/carousel/carousel4.png";
import carousel5 from "../../assets/images/carousel/carousel5.png";
import carousel6 from "../../assets/images/carousel/carousel6.png";
import carousel7 from "../../assets/images/carousel/carousel7.png";
import carousel8 from "../../assets/images/carousel/carousel8.png";
import carousel9 from "../../assets/images/carousel/carousel9.png";
import carousel10 from "../../assets/images/carousel/carousel10.png";
import Carousel from "../../components/Carousel/Carousel";
import ProductDetails from "../ProductDetails/ProductDetails";
import "./Home.css";

const Home = () => {
  const bannerImages = [
    carousel1,
    carousel2,
    carousel3,
    carousel4,
    carousel5,
    carousel6,
    carousel7,
    carousel8,
    carousel9,
    carousel10,
  ];

  return (
    <div className="main-home-container">
      <Carousel images={bannerImages} />
      <div className="home-img-container">
        <section>
          <img src={HeroImage1} alt="homeimg" className="home-img" />
        </section>
        <section>
          <img src={HeroImage2} alt="homeimg" className="home-img" />
        </section>
      </div>
      <section>
        <ProductDetails />
      </section>
    </div>
  );
};
export default Home;
