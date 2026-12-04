import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import Hero from "@/components/home/hero";
import CategoryBar from "@/components/home/category-bar";
import FeaturedListings from "@/components/home/featured-listings";
import CityTiles from "@/components/home/city-tiles";
import ListCta from "@/components/home/list-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategoryBar />
        <FeaturedListings />
        <CityTiles />
        <ListCta />
      </main>
      <Footer />
    </>
  );
}
