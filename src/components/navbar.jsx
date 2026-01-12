import { useState } from 'react';
import { LuCalendarDays } from "react-icons/lu";
import { BsFillKanbanFill } from "react-icons/bs";
import { LuClipboardList } from "react-icons/lu";
import { BsFillGridFill } from "react-icons/bs";
import { FiSun } from "react-icons/fi";
import { IoIosArrowForward } from "react-icons/io";
import { MdLogout } from "react-icons/md";
import { FiMoon } from "react-icons/fi";
import NewTaskModal from "./tasksmodal"
import NewBoardModal from './boardsmodal';
import { useTasks } from './taskscontext';
import { useBoards } from './boardscontext';
import { useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import DeleteBoardModal from './boarddelete';
import DeleteTasksModal from './tasksdelete';

export default function Navbar() {
  const [expandedItems, setExpandedItems] = useState({boards: false, tasks: false});
  const [navIsOpen, setNavIsOpen] = useState(false);
  const [modoDia, setModoDia] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [isBoardDeleteOpen, setIsBoardDeleteOpen] = useState(null);
  const [isTaskDeleteOpen, setIsTaskDeleteOpen] = useState(null);
  const {tasks, dispatch: tasksDispatch} = useTasks();
  const {boards, dispatch: boardsDispatch} =  useBoards();
  const [isOpen, setIsOpen] = useState(false);
  const navegate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navegate("/ingreso")
  };

  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    isDark ? setModoDia(false) : setModoDia(true)
  };


  return (
    <div className="flex bg-purple dark:bg-darkpurple">
      <button
        className="p-3 text-white text-2xl md:hidden bg-transparent"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <nav className={`group bg-purple text-white text-base backdrop-blur-md shadow-sm fixed p-1 py-5 md:py-10 z-50 rounded-tr-xl rounded-br-xl w-18 h-full transition-transform duration-300 dark:bg-darkpurple dark:text-slate-200
      ${isOpen ? "translate-x-0 w-60" : "-translate-x-full"} 
      md:translate-x-0 md:w-18 md:hover:w-60 flex flex-col`}
        onMouseEnter={() => setNavIsOpen(true)} onMouseLeave={() => setNavIsOpen(false)}>
        <div className="flex flex-col gap-2 md:gap-5 items-start h-full w-full">
          <a href="" className="w-full ml-1 mb-2 md:mb-7 flex items-center">
            <img src={`/logo-sin-fondo-blanco.png`} className="w-20" alt="Logo" />
          </a>
          <div className="w-auto p-1 flex items-center">
              <img src={user.imagefile} className="w-12 ml-3 object-cover rounded-full" alt="profile pic" />
              <div className="flex flex-col text-left">
                <span className={`ml-5 overflow-hidden max-w-0 ${isOpen ? "max-w-[6rem]" : "group-hover:max-w-[6rem]"} whitespace-nowrap transition-all duration-200`}>
                {user.name}
                </span>
                <a href='/editarperfil' className={`ml-5 overflow-hidden max-w-0 ${isOpen ? "max-w-[6rem] active:underline" : "group-hover:max-w-[6rem] hover:underline"} whitespace-nowrap transition-all duration-200 text-sm md:text-base`}>
                  Editar perfil
                </a>
              </div>
          </div>

          <a href="/calendario" className="w-full ml-1 pr-2">
            <div className={`flex items-center p-2 ${isOpen ? "active:bg-lightpurple dark:active:bg-darklightpurple" : "hover:bg-lightpurple dark:hover:bg-darklightpurple"} rounded-md`}>
              <LuCalendarDays className="w-6 md:w-14 h-8" />
              <span className={`ml-2 overflow-hidden max-w-0 ${isOpen ? "max-w-[8rem]" : "group-hover:max-w-[8rem]"} whitespace-nowrap transition-all duration-200 text-sm md:text-base`}>
                Calendario
              </span>
            </div>
          </a>

          <div className="w-full cursor-pointer ml-1 pr-2">
            <div className={`flex items-center p-2 ${isOpen ? "active:bg-lightpurple dark:active:bg-darklightpurple" : "hover:bg-lightpurple dark:hover:bg-darklightpurple"} rounded-md`} onClick={() => setExpandedItems({...expandedItems, tasks: !expandedItems.tasks})}>
              <LuClipboardList className="w-6 md:w-14 h-8" />
              <div className={`flex w-full items-center justify-between ml-2 overflow-hidden max-w-0 ${isOpen ? "max-w-[16rem]" : "group-hover:max-w-[8rem]"} transition-all duration-200`}>
                <span className="whitespace-nowrap text-sm md:text-base">Tareas</span>
                <IoIosArrowForward className= {`ml-1 flex-shrink-0 transition-transform duration-200 ${expandedItems.tasks ? 'rotate-90' : ''} ${!navIsOpen ? 'rotate-90' : ''}`} />
              </div>
            </div>
            {expandedItems.tasks && navIsOpen && (
              <div className="pl-8 md:ml-9 mt-1 space-y-2 text-left">
                <button onClick={() => {setIsTaskModalOpen(true); setExpandedItems({...expandedItems, tasks: !expandedItems.tasks}); setTimeout(() => setNavIsOpen(false), 50)}} className="block w-full text-left text-sm md:text-base p-1 px-2 hover:bg-lightpurple rounded dark:hover:bg-darklightpurple">
                  + Nueva tarea
                </button>
                {tasks.map((t) => 
                <div className="w-full flex p-1 px-2 hover:bg-lightpurple rounded dark:hover:bg-darklightpurple justify-between items-center">
                  <a key={t.id} href={`/tarea/${t.path}`} className='w-full text-sm md:text-base' >{t.title}</a>
                  <RiDeleteBin6Line className='hover:text-red-500' onClick={() => {setIsTaskDeleteOpen(t.id);setExpandedItems({...expandedItems, boards: !expandedItems.boards}); setTimeout(() => setNavIsOpen(false), 50)}} />
                </div>
                )}
              </div>)}
          </div>
          <NewTaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} />
          <DeleteTasksModal isOpen={isTaskDeleteOpen} taskId={isTaskDeleteOpen} onClose={() => setIsTaskDeleteOpen(null)} />
    
          <div className="w-full cursor-pointer ml-1 pr-2">
            <div className={`flex items-center p-2 ${isOpen ? "active:bg-lightpurple dark:active:bg-darklightpurple" : "hover:bg-lightpurple dark:hover:bg-darklightpurple"} rounded-md`} onClick={() => setExpandedItems({...expandedItems, boards: !expandedItems.boards})}>
              <BsFillKanbanFill className="w-6 md:w-14 h-6" />
              <div className={`flex w-full items-center justify-between ml-2 overflow-hidden max-w-0 ${isOpen ? "max-w-[16rem]" : "group-hover:max-w-[8rem]"} transition-all duration-200`}>
                <span className="whitespace-nowrap text-sm md:text-base">Tableros</span>
                <IoIosArrowForward className={`transition-transform duration-200 ${expandedItems.boards ? 'rotate-90' : ''} ${!navIsOpen ? 'rotate-90' : ''}`} />
              </div>
            </div>
            {expandedItems.boards && navIsOpen && (
              <div className="pl-8 md:ml-9 mt-1 space-y-2 text-left">
                <button onClick={() => {setIsBoardModalOpen(true); setExpandedItems({...expandedItems, boards: !expandedItems.boards}); setTimeout(() => setNavIsOpen(false), 50)}} className="block w-full text-left text-sm md:text-base p-1 px-2 hover:bg-lightpurple rounded dark:hover:bg-darklightpurple">
                  + Nuevo tablero
                </button>
                {boards.map((b) => 
                <div className="w-full flex p-1 px-2 hover:bg-lightpurple rounded dark:hover:bg-darklightpurple justify-between items-center">
                  <a key={b.id} href={`/tablero/${b.path}`} className='w-full text-sm md:text-base' >{b.title} </a>
                  <RiDeleteBin6Line className='hover:text-red-500' onClick={() => {setIsBoardDeleteOpen(b.id);setExpandedItems({...expandedItems, boards: !expandedItems.boards}); setTimeout(() => setNavIsOpen(false), 50)}} />
                </div>
                )}
              </div>
            )}
          </div>
          <NewBoardModal isOpen={isBoardModalOpen} onClose={() => setIsBoardModalOpen(false)} />
          <DeleteBoardModal isOpen={isBoardDeleteOpen} boardId={isBoardDeleteOpen} onClose={() => setIsBoardDeleteOpen(null)} />

          <a href="/priorizacion" className="w-full ml-1 pr-2">
            <div className="flex p-2 items-center hover:bg-lightpurple rounded-md dark:hover:bg-darklightpurple">
              <BsFillGridFill className="w-6 md:w-14 h-8" />
              <span className={`text-sm md:text-base ml-2 overflow-hidden max-w-0 ${isOpen ? "max-w-[8rem]" : "group-hover:max-w-[8rem]"} whitespace-nowrap transition-all duration-200`}>
                Priorización
              </span>
            </div>
          </a>
        </div>

        <div>
          <button onClick={handleLogout} className={`mb-5 ml-1 pl-2 items-center ${isOpen ? "flex" : "hidden group-hover:flex"} hover:text-red-600`}>
          <MdLogout className="w-6 md:w-14 h-8" />
          <span className={`ml-2 overflow-hidden max-w-0 ${isOpen ? "max-w-[6rem]" : "group-hover:max-w-[6rem]"} whitespace-nowrap text-sm md:text-base`}>
            Salir
          </span>
        </button>

        <div href="/lightning" className="flex pl-2 w-full items-center" onClick={toggleDarkMode}>
          {!navIsOpen ? (
            <button className="flex md:pl-2 w-full items-center" onClick={toggleDarkMode}>
              <div className="flex md:pl-2 w-full items-center">
                <FiSun className="ml-2 w-5 md:w-7 h-7" />
                <span className={`ml-2 overflow-hidden max-w-0 text-sm md:text-base ${isOpen ? "max-w-[6rem]" : "group-hover:max-w-[6rem]"} whitespace-nowrap transition-all duration-200`}>
                  {modoDia ? "Modo día" : "Modo noche"}
                </span>
              </div>
            </button>
          ):
          (<div className='flex w-full justify-between items-center mr-2 bg-slate-700 bg-opacity-20 rounded-lg p-1 relative'onClick={() => setModoDia(!modoDia)}>
            <div className={`absolute h-10 bg-white bg-opacity-25 rounded-lg transition-all duration-200 ease-in-out ${modoDia ? 'left-1 right-1/2' : 'left-1/2 right-1'}`}></div>
            <div className="flex flex-1 pl-1 items-center z-10">
              <FiSun className="w-5 h-10" />
              <span className='pl-1 text-sm'>Modo dia</span>
            </div>
            <div className="flex flex-1 pl-1 items-center z-10">
              <FiMoon className="w-4 h-10" />
              <span className='pl-1 text-sm'>Modo noche</span>
            </div>
          </div>
          )}
        </div>
        </div>
      </nav>
    </div>
  );
}
