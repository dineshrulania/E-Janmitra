import React, { useEffect, useState } from "react";
import axios from "axios";
import ComplaintList from "./ComplaintList";

const MyComplaints = () => {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    const fetchComplaints = async () => {

      const token = localStorage.getItem("authToken");

      const res = await axios.get(
        "http://localhost:8000/api/complaints/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints(res.data);

    };

    fetchComplaints();

  }, []);

  return (

    <div className="p-6">
      <ComplaintList complaints={complaints} />
    </div>

  );

};

export default MyComplaints;