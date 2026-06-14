import { FaPlus, FaDatabase } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();


  return (
    <div className="home-page">
      <h1>IDEA BUCKET</h1>
      <p className="des">IDEATE . STORE . CREATE</p>

      <div className="btns">
        <div className="btn1">
          <button onClick={()=> {navigate("/add-ideas")}}><FaPlus /></button>
          <p>Add a new idea</p>
        </div>

        <div className="btn2">
          <button onClick={()=> {navigate("/ideas")}}><FaDatabase /></button>
          <p>Look at previous ideas</p>
        </div>
      </div>
    </div>
  );
};

export default Home;