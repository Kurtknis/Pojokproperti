import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PageMeta from './PageMeta';

export default function Layout() {
  return (
    <>
      <PageMeta />
      <Header />
      <main id="main-content" className="main" role="main">
        <Outlet />
      </main>
      <Footer />
      <style>{`
        .main { min-height: calc(100vh - 72px); padding-top: 112px; display: flex; flex-direction: column; }
      `}</style>
    </>
  );
}
