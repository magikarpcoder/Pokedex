import React from "react";
import Navbar from "../../components/Navbar";
import Carousel from "../Home/Carousel"
import C1 from "../../assets/carousel_images/C1.jpg";
import C2 from "../../assets/carousel_images/C2.jpg";
import C3 from "../../assets/carousel_images/C3.jpg";
import C4 from "../../assets/carousel_images/C4.jpg";

const Home = () => {

    const images: string[] = [C1,C2,C3,C4];
    return (
        <div className="m-0 p-0">
            <Navbar/>
            <div className="bg-gray-100 p-4">
                <Carousel images={images} />
            </div>
        </div>
    )
}

export default Home;