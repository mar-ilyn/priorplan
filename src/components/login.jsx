import {React, useState} from 'react'
import Authbackground from "./authbackground";
import { useForm } from "react-hook-form";
import { useUsers } from './userscontext';
import { useNavigate } from "react-router-dom";
import bcrypt from "bcryptjs";

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const {users} = useUsers();
  const navigate = useNavigate();
  const [notRegisteredMessage, setNotRegisteredMessage] = useState("");

  const onSubmit = (data) => {
    const user = users.find((u) => u.email == data.email)
    if (user) {
    const match = bcrypt.compareSync(data.password, user.password);

    if (match) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/calendario");
    } else {
      setNotRegisteredMessage("La contraseña es incorrecta");
    }
    } else {
      setNotRegisteredMessage("Este usuario no está registrado");
    }

  };

  return (
        <Authbackground 
      title="Inicie sesión para comenzar"
      linkText="¿No tenes cuenta? Regístrate acá"
      linkHref="/registro"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xs mb-5" noValidate>

            <label htmlFor="email" className="block text-left mb-1 text-base md:text-lg font-nunito">Email:</label>
            <input type="email" placeholder="tuemail@gmail.com" 
            {...register("email", {required: "El email es obligatorio",pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "El formato del email no es válido"}})}
            className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'/>
            {errors.email && <p className='pl-4 pt-1 text-red-600'>{errors.email.message}</p>}
            
            <label htmlFor="password" className="block text-left mt-4 mb-1 text-base md:text-lg font-nunito" >Contraseña:</label>
            <input type="password" placeholder="********" className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'
            {...register("password", {required: "La contraseña es obligatoria"})}/>
            {errors.password && <p className='pl-4 pt-1 text-red-600'>{errors.password.message}</p>}

            <button type='submit' className='bg-indigo-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-colors w-full max-w-xs mt-7'>Ingresar</button>
            {notRegisteredMessage && (
                      <p className="text-red-600 text-center mt-3">{notRegisteredMessage}</p>)}
      </form>
    </Authbackground>
  )
}
