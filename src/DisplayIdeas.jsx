import { useState, useEffect } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from '@clerk/clerk-react';

const DisplayIdeas = () => {
  const [fetchedIdeas, setFetchedIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  let navigate = useNavigate();
  // 2. Destructure getToken from the hook
  const { getToken } = useAuth();

  useEffect(() => {
    const fetchIdeas = async () => {

      try {
        
        const token = await getToken();
        const res = await fetch("http://localhost:8000/api/ideas", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`
          },
          
        });

        const data  = await res.json(); 
        setFetchedIdeas(data);
      } catch (error) {
        console.error("Error fetching ideas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  const handleDeleteidea = async (id)=> {

    const token = await getToken();
    const res = await fetch(`http://localhost:8000/api/ideas/del/${id}`, {
        method : 'DELETE',
        headers: {
          "Authorization": `Bearer ${token}`
        },
    });

    if (res.ok) {
      setFetchedIdeas((prev) => prev.filter((idea) => idea._id !== id));
    }
    else {
      console.log("deletion process failed");
    }
  }

  return (
    <div className="ideas-page">
      {loading ? (
        <p className="status-text">Loading ideas...</p>
      ) : fetchedIdeas.length === 0 ? (
        <p className="status-text">No ideas yet...</p>
      ) : (
        <div className="ideas-container">
          {fetchedIdeas.map((idea) => (
            <div className="idea-card" key={idea._id}>
              
              {/* Top bar */}
              <div className="card-header">
                <h3>{idea.title}</h3>
                <FaTrash className="delete-icon" onClick={()=>handleDeleteidea(idea._id)} />
              </div>

              {/* Overview */}
              <p className="overview">{idea.overview}</p>

              {/* Button */}
              <button className="read-more" onClick={()=>{navigate(`/show-ideas/${idea._id}`)}}>Read More</button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DisplayIdeas;