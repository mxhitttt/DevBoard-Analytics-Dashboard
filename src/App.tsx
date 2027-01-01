
  import Navbar from "./components/layout/Navbar";
  import Footer from "./components/layout/Footer";

  import Overview from "./sections/Overview";
  import Explore from "./sections/Explore";
  import Repositories from "./sections/Repositories";
  import Activity from "./sections/Activity";
  import About from "./sections/About";

  import { GitHubProvider } from "./context/GitHubContext";

  function App() {
    return (
      <GitHubProvider>
        <div
          id="top"
          className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]"
        >
          <Navbar />

          <main>
            <Overview />
            <Repositories />
            <Activity />
            <Explore />
            <About />
          </main>

          <Footer />
        </div>
      </GitHubProvider>
    );
  }

  export default App;
