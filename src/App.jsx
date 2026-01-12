import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/login';
import Register from './components/register';
import MainLayout from './components/mainlayout';
import Calendar from './components/calendar';
import Tasks from './components/tasks';
import Boards from './components/boards';
import { Home } from './components/home';
import { Prior } from './components/priorizationorg';
import { EditarPerfil } from './components/editarperfil';
import { TasksProvider } from './components/taskscontext';
import { BoardsProvider } from './components/boardscontext';
import { CalendarProvider } from './components/calendarcontext';
import { UsersProvider } from './components/userscontext';
import PrivateRoute from './components/privateroute';
import PublicRoute from './components/publicroute';


export default function App() {

  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);


  return (
    <UsersProvider>
      <CalendarProvider>
        <TasksProvider>
          <BoardsProvider>
          <Router>
            <Routes>
              <Route path="/ingreso" element={<PublicRoute> <Login /> </PublicRoute>} />
              <Route path="/registro" element={<PublicRoute> <Register /> </PublicRoute>} />
              
              <Route element={<PrivateRoute> <MainLayout /> </PrivateRoute>}>
              <Route path="/inicio" element={<PrivateRoute> <Home /> </PrivateRoute>} />
                <Route path="/calendario" element={ <PrivateRoute> <Calendar /> </PrivateRoute>} />
                <Route path="/tarea/:path" element={<PrivateRoute> <Tasks /> </PrivateRoute>} />
                <Route path="/tablero/:path" element={<PrivateRoute> <Boards /> </PrivateRoute>} />
                <Route path="/priorizacion" element={<PrivateRoute> <Prior /> </PrivateRoute>} />
                <Route path="/editarperfil" element={<PrivateRoute> <EditarPerfil /> </PrivateRoute>} />
              </Route>
              
              <Route path="*" element={<PublicRoute> <Login /> </PublicRoute>} />
            </Routes>
          </Router>
          </BoardsProvider>
        </TasksProvider>
      </CalendarProvider>
    </UsersProvider>
  );
}

