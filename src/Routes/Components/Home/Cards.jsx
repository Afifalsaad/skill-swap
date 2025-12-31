import React, { use } from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const dataPromise = fetch("/data.json").then((res) => res.json());

const Cards = () => {
  const skillsData = use(dataPromise);

  return (
    <div className="bg-[#f7f7f7] rounded-xl">
      <div className="text-center pt-6  mx-auto">
        <h1 className="text-4xl font-bold mb-2">
          Popular <span className="text-[#4a9293]">Skills</span>{" "}
        </h1>
        <p className="w-8/12 mx-auto text-[#969696] hidden md:block lg:block">
          Explore a diverse range of skills contributed by passionate learners
          and experts from around the world. Our community-driven platform
          connects you with the right people to learn from or teach.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-5">
        {skillsData.map((skill) => (
          <div>
            <div className="bg-base-100 shadow-sm p-5 rounded-xl">
              <img
                className="w-[300px] h-[300px] mx-auto rounded-xl"
                src={skill.image}
                alt="Shoes"
              />

              <div className="card-body">
                <div className="flex justify-between items-center text-[18px] lg:mb-0 md:mb-12 text-[#488a84]">
                  <div className="flex gap-1 items-center">
                    <FaStar /> <h2>{skill.rating}</h2>
                  </div>
                  <h2>{skill.category}</h2>
                </div>
                <div className="flex justify-between items-end h-[100px] mb-4">
                  <h2 className="card-title text-2xl font-bold">
                    {skill.skillName}
                  </h2>
                  <div>
                    <h2 className="font-bold text-2xl text-[#422addc4]">
                      ${skill.price}
                    </h2>
                  </div>
                </div>

                <Link
                  to={`/details/${skill.skillId}`}
                  className="btn btn-soft btn-primary">
                  View details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
