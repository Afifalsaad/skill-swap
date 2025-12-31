import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";

const Details = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [details, setDetails] = useState([]);

  useEffect(() => {
    const filteredDetails = data.find((d) => d.skillId == id);
    setDetails(filteredDetails);
  }, [data, id]);

  return (
    <div className=" bg-base-200 ">
      <div className="flex items-center flex-col lg:flex-row p-5">
        <img src={details.image} className="max-w-sm rounded-lg shadow-2xl" />
        <div className="ml-5">
          <h1 className="text-5xl font-bold mb-3 mt-5 ">{details.skillName}</h1>
          <p className="py-2 text-xl">
            <span className="font-bold">Email:</span> {details.providerEmail}
          </p>
          <p className="py-2 text-xl">
            <span className="font-bold">Price:</span> ${details.price}
          </p>
          <p className="py-2 text-xl">
            <span className="font-bold">Rating:</span> {details.rating}
          </p>
          <p className="py-2 text-xl">
            <span className="font-bold">Available:</span>{" "}
            {details.slotsAvailable}
          </p>
          <p className="py-2 text-xl">
            <span className="font-bold">Category:</span> {details.category}
          </p>
          <p className="py-2 text-xl">{details.description}</p>
          <Link to="/booking" className="btn btn-primary mt-3">
            Book Session
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Details;
