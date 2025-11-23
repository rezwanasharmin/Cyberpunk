import Image from "next/image";
import Nanbar from "./Components/Nanbar";
import Container from "./Components/Container";
import Banner from "./Components/Banner";
import Dreams from "./Components/Dreams";
import Dive from "./Components/Dive";
import Into from "./Components/Into";
import Protal from "./Components/Protal";
import Footer from "./Components/Footer";

export default function Home() {
  return (
    <div className="bg-black  ">
       <Nanbar />
       <Banner/>
       <Dreams/>
       <Dive/>
       <Into/>
       <Protal/>
       <Footer/>
      <Container className="border-l-2 border-r-2 border-amber-600 min-h-screen ">
        {/* <Nanbar /> */}
      </Container>

    </div> 
  );
}
