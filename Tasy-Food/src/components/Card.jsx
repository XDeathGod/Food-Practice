import React from "react";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";

function Card({ food_name, id, food_type, food_image, price }) {
  let dispatch = useDispatch();
  return (
    <div
      key={id}
      className="w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-pink-300 cursor-pointer"
    >
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={food_image} alt={food_name} className="object-cover" />
      </div>
      <div className="text-2xl font-semibold">{food_name}</div>
      <div className="w-full flex justify-between items-center">
        <div className="text-lg font-bold text-pink-500">${price}</div>
        <div className="flex justify-center items-center gap-2 text-pink-500 text-bold text-lg">
          {food_type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{food_type}</span>
        </div>
      </div>
      <button
        className="w-full p-3 rounded-lg bg-pink-500 text-white hover:bg-pink-400 transition-all"
        onClick={() => {
          {
            dispatch(
              AddItem({
                id: id,
                food_name: food_name,
                food_image: food_image,
                food_price: price,
                qty: 1,
              })
            );
            toast(`Dish ${food_name} is added...`);
          }
        }}
      >
        Add to dish
      </button>
    </div>
  );
}

export default Card;
