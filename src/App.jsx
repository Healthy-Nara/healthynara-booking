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



function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <div className="max-w-2xl mx-auto ">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:id" element={<HomePage />} />
          <Route path="/term" element={<Term />} />
          <Route path="/term/:id" element={<Term />} />
          <Route path="/form-one" element={<FormOne />} />
          <Route path="/form-one/:id" element={<FormOne />} />
          <Route path="/form-two" element={<FormTwo />} />
          <Route path="/form-two/:id" element={<FormTwo />} />
          <Route path="/form-three" element={<FormThree />} />
          <Route path="/form-three/:id" element={<FormThree />} />
          {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
          <Route path="/success" element={<SuccessModal />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
