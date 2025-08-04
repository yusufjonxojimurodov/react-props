import React from "react";

const CardComponent = (props) => {
  return (
    <>
        <div className="flex justify-center  items-center flex-col w-[300px] !p-6 bg-[#FCF2E5] rounded-4xl shadow-md">
          <img
            className="w-full h-[300px] object-cover"
            src={props.image}
            alt="image"
          />
          <div className="flex justify-center items-center gap-4 mt-4">
            <p className="font-[900] text-[24px]">{props.firstName}</p>
            <p className="font-[900] text-[24px]">{props.lastName}</p>
          </div>
          <p className="font-[400] text-[18px] text-gray-400">{props.skill}</p>
          <p className="font-[400] text-[18px] text-gray-400">{props.job}</p>
        </div>
    </>
  );
};

export default CardComponent;
