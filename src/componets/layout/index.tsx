import { Header } from '../header';
import { Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div>
      <h1>
        <Header />
        <Outlet />
      </h1>
    </div>
  );
}
