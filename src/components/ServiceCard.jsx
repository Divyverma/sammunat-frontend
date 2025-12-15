import React from "react";

const ServiceCard = ({ icon, title, body, bgColor, textColor, iconBg, iconColor }) => {
  return (
    <>
      <div className={`${textColor} w-[390px] h-[240px] rounded-3xl flex flex-col justify-center items-start p-8 ${bgColor}`}>
        <h1 className={`${iconBg} ${iconColor} p-4 rounded-full text-2xl mb-4`}>{icon}</h1>
        <div>
          <h1 className="text-xl  capitalize font-bold">{title}</h1>
          <h1 className="text-sm">{body}</h1>
        </div>
      </div>
    </>
  );
};

export default ServiceCard;
