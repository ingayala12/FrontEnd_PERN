import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <header className="bg-slate-800 py-10">
        <h1 className="text-white text-center text-3xl md:text-5xl font-bold">
          Administrador de Productos
        </h1>
      </header>
      <main className="max-w-4xl mx-auto mt-12">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
