import Navbar from './navbar';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="min-h-screen inset-0 bg-[url('/imgback.png')] bg-cover bg-no-repeat bg-center dark:bg-[url('/moon.png')] dark:bg-slate-200">
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}