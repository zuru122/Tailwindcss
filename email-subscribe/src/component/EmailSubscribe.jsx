import React from "react";

function EmailSubscribe() {
  return (
    <>
      {/* Background Container */}
      <div className="flex items-center justify-center h-screen bg-zinc-700">
        {/* Card background */}
        <div className="bg-zinc-800 p-2 mx-6 rounded-2xl">
          <div className="flex flex-col md:flex-row rounded-l-xl">
            <img
              src="image.jpg"
              alt=""
              className="object-fit rounded-xl h-90 md:h-64 md:rounded-l-xl md:rounded-r-none transform hover:scale-105 hover:rounded-xl duration-200"
            />

            <div className="p-6 md:p-12">
              <h2 className="font-serif text-xl font-medium text-center text-white md:text-left">
                Get diet and fitness tips in your inbox
              </h2>
              <p className="max-w-xs my-4 text-xs leading-5 tracking-wide text-center text-white md:text-left">
                Eat better and exercise better. Sign up for the Diet & Fitness
                news letter
              </p>
              <div className="flex flex-col mt-5 space-y-4 md:space-x-3 md:flex-row md:space-y-0">
                <input
                  className="p-2 px-4 text-center text-white bg-zinc-800 border border-zinc-600 placeholder:text-xs placeholder:text-center md:text-left placeholder:md:text-left focus:outline-none"
                  type="text"
                  placeholder="Enter your email address"
                />

                <button className="px-5 py-3 text-center text-zinc-700 bg-lime-500 rounded-xl text-xs cursor-pointer hover:bg-lime-700 duration-500 hover:text-white ">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EmailSubscribe;
