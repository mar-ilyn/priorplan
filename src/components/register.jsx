import {React, useState, useEffect} from 'react'
import Authbackground from "./authbackground";
import { useForm } from "react-hook-form";
import { useUsers } from './userscontext';
import { FiUpload } from "react-icons/fi";
import bcrypt from "bcryptjs";

export default function Register() {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  const {users, dispatch} = useUsers();
  const [fileName, setFileName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const password = watch("password");

  const handleImageToBase64 = (file, callback) => {
  const reader = new FileReader();
  reader.onloadend = () => callback(reader.result);
  reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    const hashed = bcrypt.hashSync(data.password, 10);
    
    handleImageToBase64(imageFile, (base64) => {
      dispatch({type: "add_user", name: data.name, email: data.email, password: hashed, imagename: fileName, imagefile: base64});
    });

    reset()
    setFileName("");
    setImageFile(null);

    setSuccessMessage("Usuario registrado correctamente");
  };

  return (
    <Authbackground 
          title="Complete el formulario de registro" 
          buttonText="Registrarme" 
          linkText="Ya tenes una cuenta? Inicia sesión acá"
          linkHref="/ingreso"
        >
          <form className="w-full max-w-xs mb-2" onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="name" className="block text-left mb-4 text-lg font-nunito">Nombre de usuario:
                  <input placeholder="Nombre de usuario" 
                    className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'
                    {...register("name", {required: "Ingrese su nombre", minLength: { value: 3, message: "Mínimo 3 caracteres" }})}
                  />
                  {errors.name && <p className='pl-4 mt-1 text-red-600'>{errors.name.message}</p>}
                </label>

                <label htmlFor="email" className="block text-left mb-1 text-lg font-nunito">Email:
                  <input placeholder="tuemail@gmail.com" 
                    className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'
                    {...register("email", {required: "Ingrese un email",pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "El formato del email no es válido"}, validate: (value) => !users.some((u) => u.email === value) || "Este email ya está registrado"})}
                  />
                  {errors.email && <p className='pl-4 pt-1 text-red-600'>{errors.email.message}</p>}
                </label>
                
                <label className="block text-left mt-4 mb-1 text-lg font-nunito">Contraseña:
                    <input type="password" placeholder="********" 
                    className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'
                     {...register("password", {required: "Ingrese una contraseña",pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/, message: "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número"}})}
                    />
                    {errors.password && <p className='pl-4 pt-1 text-red-600'>{errors.password.message}</p>}
                </label>

                <label className="block text-left mt-4 mb-1 text-lg font-nunito">Repetir contraseña:
                    <input type="password" placeholder="********" 
                      className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200'
                      {...register("secpassword", {required: "Repita la contraseña", validate: value => value === password || "Las contraseñas no coinciden"})}
                    />
                    {errors.secpassword && <p className='pl-4 pt-1 text-red-600'>{errors.secpassword.message}</p>}
                </label>
                
                 <label htmlFor='image' className="flex flex-row gap-2 m-auto mt-5 items-center justify-center cursor-pointer border-2 border-gray-400 w-2/3 py-2 rounded-lg text-gray-700">
                    <FiUpload /> Subir foto de perfil
                    <input type="file" id="image" accept="image/*" {...register("file", { required: "Seleccione una imagen" })} className="hidden" 
                      onChange={(e) => {
                      if (e.target.files.length > 0) {
                        setFileName(e.target.files[0].name);
                        setImageFile(e.target.files[0])
                      } else {setFileName("");setImageFile(null)}}} />
                  </label>
                  {errors.file && <p className='pl-4 pt-1 text-red-600 text-center'>{errors.file.message}</p>}
                  {fileName && (<p className="mt-2 text-center text-base text-gray-700">Imagen elegida: {fileName}</p>)}

                <button type='submit' className='bg-indigo-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-colors w-full max-w-xs mt-7'>Registrarme</button>
                {successMessage && (
                      <p className="text-green-600 text-center mt-3">{successMessage}</p>
                  )}
          </form>
        </Authbackground>
  )
}
