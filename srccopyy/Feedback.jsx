import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function Feedback() {
  const { id } = useParams(); // waiter id
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const sendFeedback = () => {
    axios.post("http://127.0.0.1:8000/api/feedback", {
      waiter_id: id,
      restaurant_id: 1,
      rating,
      comment
    }).then(() => alert("Thank you!"));
  };

  return (
    <div>
      <h2>Rate your experience</h2>

      <input type="number" onChange={(e)=>setRating(e.target.value)} />
      <textarea onChange={(e)=>setComment(e.target.value)} />

      <button onClick={sendFeedback}>Send</button>
    </div>
  );
}

export default Feedback;