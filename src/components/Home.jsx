import Navbar from "./Navbar";
import Footer from "./Footer";
import studentImage from "../assets/image/Student.png"; // Adjust path as needed
import "animate.css"; // ✅ Only if using NPM-based Animate.css

const Home = () => {
  return (
  
    <div className= "min-h-screen flex flex-col">
        <Navbar />
      <div className="pt-20">
        <header className="grid grid-cols-2  mt-10 animate__animated animate__fadeIn bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% rounded-lg shadow-lg">
          <div className="p-4 flex justify-center items-center"> {/* ✅ Fixed width issue */}
            <img
              src={studentImage}
              className="w-3/4 mt-4 rounded-full animate__animated animate__pulse border border-2 shadow-xl" // ✅ Fixed animation class
              alt="Student"
            />
          </div>
          <div>
            <h1>Say Hello!</h1>
            <p>Enjoy complete digital learning experience</p>
            <div>
              <button>Learn More</button>
              <button>Watch Video</button>
            </div>
          </div>
        </header>
      </div>
      <Footer />
    </div>
  );
};

export default Home;

