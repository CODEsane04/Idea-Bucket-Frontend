import {
  ClerkLoaded,
  ClerkLoading,
  SignIn,
  SignedIn,
  SignedOut,
} from "@clerk/clerk-react";

import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import DisplayIdeas from "./DisplayIdeas";
import AddIdeas from "./Addidea";
import IdeaDetails from "./IdeaDetails";

function App() {
  return (
    <>
      <ClerkLoading>
        <p>Loading...</p>
      </ClerkLoading>

      <ClerkLoaded>
        <SignedOut>
          <SignIn />
        </SignedOut>

        <SignedIn>
          <div className="app-container">
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ideas" element={<DisplayIdeas />} />
              <Route path="/add-ideas" element={<AddIdeas />} />
              <Route path="/show-ideas/:id" element={<IdeaDetails />} />
            </Routes>
          </div>
        </SignedIn>
      </ClerkLoaded>
    </>
  );
}

export default App;