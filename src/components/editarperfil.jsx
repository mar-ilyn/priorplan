import {React, useState, useEffect} from 'react'
import { useForm } from "react-hook-form";
import { FiUpload } from "react-icons/fi";
import { useUsers } from './userscontext';
import bcrypt from "bcryptjs";

export const EditarPerfil = () => {
  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
  const [fileName, setFileName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const {users , dispatch} = useUsers()
  
  const password = watch("password");

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  
  useEffect(() => {

  if (user) {
    const updatedUser = users.find((u) => u.id === user.id);
    if (updatedUser) {
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  }
  }, [users]);


  const handleImageToBase64 = (file, callback) => {
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    const hashed = bcrypt.hashSync(data.password, 10);
    if (imageFile) {
    handleImageToBase64(imageFile, (base64) => {
      dispatch({type: "edit_user", id: user.id, name: data.name, password: hashed, imagename: fileName, imagefile: base64});
    });
    } else {
    dispatch({ type: "edit_user", id: user.id, name: data.name, password: hashed});
    }

    reset()
    setFileName("");
    setImageFile(null);

    window.location.reload()
    setSuccessMessage("Usuario actualizado correctamente");
};

  return (
    <div className="flex flex-col items-center pt-10 md:pt-24 max-w-sm overflow-hidden bg-opacity-35 text-slate-700 dark:text-slate-100">
        <div className='flex mb-5'>
            <img src="/profile.webp" className="h-full w-14 mr-4 mb-1 object-cover rounded-full" alt="profile pic" />
            <div className=''>
                <h2 className='text-base md:text-xl'>{user.name}</h2>
                <h2 className='text-base md:text-lg'>{user.email}</h2>
            </div>
        </div>
            <form className="w-full max-w-xs mb-5" onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="name" className="block text-left mb-4 text-base md:text-lg font-nunito">Nombre de usuario:
                  <input placeholder="Nombre de usuario" value={user.name}
                    className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200 dark:border-darkpurple dark:bg-slate-700 dark:text-slate-100'
                    {...register("name", {required: "Ingrese su nombre", minLength: { value: 3, message: "Mínimo 3 caracteres" }})}
                  />
                  {errors.name && <p className='pl-4 mt-1 text-red-600'>{errors.name.message}</p>}
                </label>
                
                <label className="block text-left mt-4 mb-1 text-base md: font-nunito">Contraseña:
                    <input type="password" placeholder="********" 
                    className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200 dark:border-darkpurple dark:bg-slate-700 dark:text-slate-100'
                     {...register("password", {required: "Ingrese su contraseña actual o una nueva",pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/, message: "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número"}})}
                    />
                    {errors.password && <p className='pl-4 pt-1 text-red-600'>{errors.password.message}</p>}
                </label>

                <label className="block text-left mt-4 mb-1 text-base md: font-nunito">Repetir contraseña:
                    <input type="password" placeholder="********" 
                      className='w-full px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple hover:border-indigo-200 hover:bg-indigo-50 focus:bg-white text-black transition-colors duration-200 dark:border-darkpurple dark:bg-slate-700 dark:text-slate-100'
                      {...register("secpassword", {required: "Repita la contraseña", validate: value => value === password || "Las contraseñas no coinciden"})}
                    />
                    {errors.secpassword && <p className='pl-4 pt-1 text-red-600'>{errors.secpassword.message}</p>}
                </label>

                 <label htmlFor='image' className="flex flex-row gap-2 m-auto mt-5 items-center justify-center cursor-pointer border-2 border-gray-500 w-2/3 py-2 rounded-lg text-gray-700 dark:text-slate-100">
                    <FiUpload /> Cambiar foto de perfil
                    <input type="file" id="image" accept="image/*" {...register("file")} className="hidden" 
                      onChange={(e) => {
                      if (e.target.files.length > 0) {
                        setFileName(e.target.files[0].name);
                        setImageFile(e.target.files[0])
                      } else {setFileName("");}}} />
                      {errors.file && <p className='pl-4 pt-1 text-red-600'>{errors.file.message}</p>}
                  </label>
                  {fileName ? (<p className="mt-2 text-center text-base text-gray-700 dark:text-slate-100">Imagen elegida: {fileName}</p>) :
                  (<p className="mt-2 text-center text-base text-gray-700 dark:text-slate-100">Imagen actual: {user.imagename}</p>)}

                <button type='submit' className='bg-purple text-slate-100 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-400 transition-colors w-full max-w-xs mt-7 dark:bg-darkpurple dark:border-darkpurple dark:hover:bg-darklightpurple'>Guardar</button>
                {successMessage && 
                (<p className="text-green-600 text-center mt-3">{successMessage}</p>)}
          </form>
          </div>
  )
}
