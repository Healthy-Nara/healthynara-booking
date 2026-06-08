import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./components/HomePage";
import { Toaster } from "sonner";
import Term from "./components/Term";
import FormOne from "./components/FomrOne";
import FormTwo from "./components/FomrTwo";
import FormThree from "./components/FormThree";
import SuccessModal from "./components/SuccessModal";
import logo from "./assets/image/Vector.png";

function TokenPage() {
  const [tokenId, setTokenId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tokenId.trim()) {
      navigate(`/${tokenId.trim()}`);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-background md:w-[500px] mx-auto py-1 px-[24px] ">
      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4">
        <img src={logo} alt="HealthyNara Logo" className="w-[100px] h-[100px] rounded-2xl mb-6" />
        <h1 className="text-xl font-semibold mb-4">Enter Your Token ID</h1>
        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3 w-full">
          <input
            type="text"
            value={tokenId}
            onChange={(e) => setTokenId(e.target.value)}
            placeholder="Token ID"
            className="w-full border border-gray-300 rounded-full px-4 py-3 text-center text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-primary text-white px-4 py-[16px] rounded-full font-bold text-[14px] flex justify-center items-center transition-all duration-300 ease-in-out active:bg-secondary"
          >
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <div className="max-w-2xl mx-auto ">
        <Routes>
          <Route path="/" element={<TokenPage />} />
          <Route path="/:id" element={<HomePage />} />
          <Route path="/term/:id" element={<Term />} />
          <Route path="/form-one/:id" element={<FormOne />} />
          <Route path="/form-two/:id" element={<FormTwo />} />
          <Route path="/form-three/:id" element={<FormThree />} />
          {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
          <Route path="/success" element={<SuccessModal />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
