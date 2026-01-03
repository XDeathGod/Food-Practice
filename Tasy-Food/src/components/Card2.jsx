import React from "react";
import image1 from "../assets/image1.avif";
import { MdDeleteOutline } from "react-icons/md";
import { useDispatch } from "react-redux";
import { DecrementItem, IncrementItem, RemoveItem } from "../redux/cartSlice";

function Card2({ id, food_name, food_image, qty }) {
  let dispatch = useDispatch();

  return (
    <div className="w-full h-[120px] p-2 shadow-lg flex justify-between">
      <div className="w-[60%] h-full flex gap-5">
        <div className="w-[60%] h-full overflow-hidden rounded-lg">
          <img src={food_image} alt="" className="object-cover" />
        </div>
        <div className="w-[40%] h-full flex flex-col gap-3">
          <div className="text-lg text-gray-600 font-semibold">{food_name}</div>
          <div className="w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold text-xl border-2 border-pink-400">
            <button
              onClick={() =>
                dispatch(DecrementItem({ id, food_image, food_name }))
              }
              className="w-[30%] h-full bg-white flex justify-center items-center text-pink-400 hover:text-gray-200"
            >
              -
            </button>
            <span className="w-[40%] h-full bg-slate-200 flex justify-center items-center">
              {qty}
            </span>
            <button
              onClick={() =>
                dispatch(IncrementItem({ id, food_image, food_name }))
              }
              className="w-[30%] h-full bg-white flex justify-center items-center  text-pink-400 hover:text-gray-200"
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-end gap-6">
        <span className="text-xl text-pink-400 font-semibold">$400</span>
        <MdDeleteOutline
          className="w-[30px] h-[30px] text-red-400 cursor-pointer"
          onClick={() => dispatch(RemoveItem(id))}
        />
      </div>
    </div>
  );
}

export default Card2;
