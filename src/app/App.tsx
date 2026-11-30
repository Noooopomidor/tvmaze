import { Background } from './Background/Background';
import { Content } from './Content/Content';
import { Footer } from './Footer/Footer';
import { Header } from './Header/Header';
import { LoginPage } from './LoginPage/LoginPage';
import { SearchField } from './SearchField/SearchField';
import { ToastHost } from './ToastHost/ToastHost';

const App = ({ isLoginPage }: { isLoginPage: boolean }) => (
  <div className="relative isolate mx-auto flex min-h-svh w-full max-w-7xl flex-col px-5 pt-8 sm:px-12 sm:pt-12">
    <Background />
    {isLoginPage ? (
      <LoginPage />
    ) : (
      <>
        <Header />
        <SearchField />
        <Content />
        <ToastHost />
        <Footer />
      </>
    )}
  </div>
);

export default App;
