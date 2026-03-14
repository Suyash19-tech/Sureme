import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Outlet />
    </div>
  );
};

export default Layout;
