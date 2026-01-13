import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Booking() {
  return (
    <>
      <Navbar />
      <div className="w-full min-h-screen flex items-center justify-center">
        <p className=" text-4xl text-violet-400 font-bold">This the Booking Page</p>
      </div>
      <Footer />
    </>
  );
}