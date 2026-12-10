
import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import BlogSection from "./BlogSection";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <main>
        <Hero />
        <BlogSection searchTerm={searchTerm} />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

export default App;
