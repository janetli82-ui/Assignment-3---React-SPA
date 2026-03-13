import { Swiper, SwiperSlide } from 'swiper/react';
import { useState } from 'react';
import "./home.css";
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';



//from swiper library
const Home = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return(
   <>
     <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
        }}
        spaceBetween={10}
        navigation={true}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper2"
      >
        <SwiperSlide>
          <img src="./images/city.jpg"/>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/wall.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/yuan.jpg"/>
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/bu.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/leshan.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/dun.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/solider.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="./images/ma.jpg" />
        </SwiperSlide>
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={4}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mySwiper"
      >
        <SwiperSlide>
          <h3>Palace Museum</h3>
        </SwiperSlide> 
        <SwiperSlide>
          <h3>The Great Wall</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Yuanmingyuan</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Potala Palace</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Leshan Giant Buddha</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Mogao Caves</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Terracotta Army</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>Mawangdui Han Tombs</h3>
        </SwiperSlide>
      </Swiper>
    </>
  )
}

export default Home