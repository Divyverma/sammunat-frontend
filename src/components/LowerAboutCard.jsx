import React from 'react'

const LowerAboutCard = ({title, icon, body}) => {
  return (
    <>
      <div className=" p-5 bg-[#F4F4F4] w-[24%] h-full rounded-3xl flex flex-col justify-center items-start">
        <div className="flex justify-center items-center font-bold gap-3 mb-2 text-xl">
          <h1>{title}</h1>
          <h1 className="bg-[#B8FF65] p-4 rounded-full">{icon}</h1>
        </div>
        <p className="text-sm">{body}</p>
      </div>
    </>
  )
}

export default LowerAboutCard
