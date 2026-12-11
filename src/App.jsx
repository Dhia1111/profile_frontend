import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
  Outlet,
} from "react-router-dom";
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Navbar,
  PrivacyPolicy,
  Skills,
  Works,
} from "./components";

const RootLayout = () => (
  <div className='relative z-0 min-h-screen bg-primary'>
    <Navbar />
    <Outlet />
  </div>
);

const LandingPage = () => (
  <>
    <div className='bg-accent/5'>
      <Hero />
    </div>
    <About />
    <Skills />
    <Education />
    <Experience />
    <Works />
    <div className='relative z-0'>
      <Contact />
    </div>
  </>
);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<RootLayout />}>
      <Route index element={<LandingPage />} />
      <Route path='PrivacyPolicy' element={<PrivacyPolicy />} />
    </Route>
  )
);

const App = () => <RouterProvider router={router} />;

export default App;
