import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const IdeaDetails = () => {
  const { id } = useParams();
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIdea = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/ideas/show/${id}`, {
          credentials: "include",
        });

        const data = await res.json();
        setIdea(data);
      } catch (error) {
        console.error("Error fetching idea:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIdea();
  }, [id]);

  // 🔄 Loading state
  if (loading) {
    return <p className="status-text">Loading idea...</p>;
  }

  // ❌ Safety check
  if (!idea) {
    return <p className="status-text">Idea not found</p>;
  }

  return (
    <div className="idea-details-page">

      {/* LEFT PANEL */}
      <div className="left-panel">
        <div className="title-box">
          <h2>{idea.title}</h2>
        </div>

        <div className="idea-box">
          <p>{idea.idea}</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <h2>Execution Steps</h2>

        <div className="steps-container">
          {idea.steps.map((step, index) => (
            <div className="step-card" key={index}>
              <h4>Step {index + 1}</h4>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default IdeaDetails;