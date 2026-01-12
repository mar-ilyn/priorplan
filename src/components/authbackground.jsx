import React from 'react'

import { Link } from 'react-router-dom';

export default function AuthBackground({ children, title, buttonText, linkText, linkHref }) {
  return (
    <div className="fixed inset-0 bg-[url('/Fondo.png')] p-5 md:p-0 bg-cover bg-no-repeat bg-center flex flex-col md:flex-row font-nunito">
      <div className='flex-1 flex flex-col justify-center items-center'>
        <img src="/logo-sin-fondo.png" className='w-2/3' alt="Logo" />
        <h5 className='italic text-lg text-center'>Dale prioridad a tus tareas y orden a tu mente</h5>
      </div>
      <div className='bg-slate-50 py-10 px-5 md:py-0 flex-1 rounded-xl md:rounded-tr-none md:rounded-br-none flex flex-col justify-center items-center gap-1'>
        <h5 className='text-xl md:text-2xl mb-5 font-bold'>{title}</h5>
        {children}
        <Link to={linkHref} className="text-indigo-500 hover:underline">
          {linkText}
        </Link>
      </div>
    </div>
  );
}

