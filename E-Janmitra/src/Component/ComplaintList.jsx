import React from "react";

const ComplaintList = ({ complaints }) => {

  if (!complaints || complaints.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No complaints found
      </p>
    );
  }

  return (

    <div className="grid gap-6">

      {complaints.map((complaint) => (

        <div
          key={complaint._id}
          className="bg-white shadow p-5 rounded-lg"
        >

          <h2 className="text-xl font-semibold">
            {complaint.title}
          </h2>

          <p className="text-gray-600 mt-1">
            {complaint.description}
          </p>

          <p className="mt-2 text-sm">
            Status:
            <span className="ml-2 font-bold capitalize">
              {complaint.status}
            </span>
          </p>

          {complaint.location && (
            <p className="mt-2 text-sm">
              Location:
              {" "}
              {complaint.location.address},{" "}
              {complaint.location.city} - {complaint.location.pincode}
            </p>
          )}

          {complaint.image && (
            <img
              src={complaint.image}
              alt="Complaint"
              className="w-40 mt-3 rounded-lg border"
            />
          )}

        </div>

      ))}

    </div>

  );

};

export default ComplaintList;