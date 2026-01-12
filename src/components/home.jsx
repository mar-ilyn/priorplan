
import { LuCalendarDays } from "react-icons/lu";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { carouselInfo } from "../data/sectionsCarousel";
import { useState } from 'react'
import ImageModal from './imagemodal';

export const Home = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className="w-full pb-10 md:pb-0 min-h-screen md:pt-10 md:pl-24 bg-indigo-700 bg-opacity-35 font-bold">
          <div className='w-auto'>
            <h1 className="text-gray-50 inline-block pt-5 pb-2 w-full text-center text-xl md:text-3xl">Priorización de actividades</h1>
            <p className="text-gray-50 md:px-32 inline-block p-2 md:p-5 w-full text-center text-sm md:text-base">
                PriorPlan es una plataforma diseñada para ayudar a las personas a organizar, priorizar y gestionar sus tareas de manera eficiente. Su objetivo principal es facilitar la toma de decisiones sobre qué hacer primero y mejorando la productividad diaria.
                <br /> La aplicación combina diferentes métodos de organización permitiendo al usuario elegir la forma que mejor se adapte a su estilo de trabajo. Gracias a su interfaz clara e intuitiva, PriorPlan permite visualizar el estado de las tareas, planificar el tiempo y mantener el enfoque en lo realmente importante.
            </p>
          </div>
          <Swiper spaceBetween={30} slidesPerView={1} autoHeight={true} navigation modules={[Navigation]} className="my-swiper w-11/12 md:w-10/12 mx-auto rounded-xl bg-gray-50 px-4 sm:px-7 lg:p-5 bg-opacity-40 mt-5 text-gray-50 shadow-lg shadow-black/10" >
              {carouselInfo.map((section)=> (
                <SwiperSlide className="flex flex-col lg:flex-row items-center justify-around gap-6 py-6 h-auto" key={section.id}>
                  <div className='text-center pb-10 px-4 md:px-9 lg:w-5/12'>
                      <div className="flex items-center justify-center mb-5">
                        <LuCalendarDays className="text-4xl" />
                        <h2 className='text-lg md:text-xl ml-2'>{section.title} </h2>
                      </div>
                      <p className="whitespace-pre-line text-left text-sm md:text-base">{section.description}</p>
                  </div>
                  <div className='lg:w-5/12'>
                    <img src={section.image} onClick={() => setActiveImage(section.image)} className="rounded-md shadow-lg shadow-black/10 cursor-zoom-in" alt="" />
                  </div>
              </SwiperSlide>
              ))}
          </Swiper>
          <ImageModal image={activeImage} onClose={() => setActiveImage(null)} />
    </div>
  )
}
