import React, { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { FaSearchengin } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav() {
  let { input, setInput, setCategory, setShowCart } = useContext(dataContext);
  let { cart } = useSelector((state) => state);
  console.log(cart.length);
  useEffect(() => {
    let cat = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input)
    );
    setCategory(cat);
  }, [input]);

  return (
    <div className="w-full h-[100px] flex justify-between items-center px-8 md:px-8">
      <div className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl">
        <MdFastfood className="w-[30px] h-[30px] text-pink-500" />
      </div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-[60%] h-[70px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md"
      >
        <FaSearchengin className="text-pink-500 w-[20px] h-[20px]" />
        <input
          type="text"
          placeholder="Search Food Items here..."
          className="w-[100%] outline-none text-[20px]"
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </form>
      <div
        className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative"
        onClick={() => setShowCart(true)}
      >
        <span className="absolute top-0 right-2 text-pink-500 font-bold">
          {cart.length}
        </span>
        <TiShoppingCart className="w-[30px] h-[30px] text-pink-500 cursor-pointer" />
      </div>
    </div>
  );
}

export default Nav;
