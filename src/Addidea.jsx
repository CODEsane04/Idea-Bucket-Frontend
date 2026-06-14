import { useState } from "react";
import { useAuth } from '@clerk/clerk-react';

const AddIdea = () => {
  const [title, setTitle] = useState("");
  const [idea, setIdea] = useState("");
  
  //new states to show the loading page and the response
  const [isLoading, setisLoading] = useState(false);
  const [aiResponse, setaiResponse] = useState(null);

  // 2. Destructure getToken from the hook
  const { getToken } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    //trigger laoding screen
    setisLoading(true);

    try {

      const token = await getToken();
      const res = await fetch("http://localhost:8000/api/ideas/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        
        body: JSON.stringify({
          title,
          idea,
        }),
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        setaiResponse(data);
        // reset
        setTitle("");
        setIdea("");
      }
      else {
        console.log("backend returned an error");
      }

    } 
    catch (error) {
      console.error("Error:", error);
    }
    finally {
      //turn off the loading screen
      setisLoading(false);
    }

  };

  if (isLoading) {
    

    return (
      <div className="add-idea-page">
        <div className="loading_container">
          <h2>Analyzing your idea</h2>
          <p>Our AI is mapping out your execution steps.</p>
          {/* You can drop a CSS spinner in here later */}
        </div>
      </div>
    );
  }
  
  if (aiResponse) {
    return (
      <div className="add-idea-page">
        <div className="results-container">
          <h2>Execution Plan Ready</h2>
          <p><strong>Overview:</strong> {aiResponse.overview}</p>
          
          <div className="steps-list">
            <h3>Steps of execution:</h3>
            <ul>
              {aiResponse.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>

          <button onClick={() => setaiResponse(null)}>
            Add Another Idea
          </button>
        </div>
      </div>
    );
  }

  //default view
  return (
    <div className="add-idea-page">
      <form className="idea-form" onSubmit={handleSubmit}>
        <h1>Add New Idea</h1>

        <label>Title</label>
        <input
          type="text"
          placeholder="Enter your idea title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Idea</label>
        <textarea
          placeholder="Describe your idea in detail..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <button type="submit">Save Idea</button>
      </form>
    </div>
  );
};

export default AddIdea;