import React, { useContext } from "react";
import Nav from "../components/Nav";
import Categories from "../category";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { GiCrossMark } from "react-icons/gi";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Home() {
  let { category, setCategory, input, showcart, setShowCart } =
    useContext(dataContext);
  let seletor = useSelector((state) => state.cart);
  console.log("selector", seletor);
  //id, food_name, food_image, qty
  const subtotal = seletor.reduce(
    (total, item) => total + item.qty * item.food_price,
    0
  );
  const delivery = 20;
  const taxes = (subtotal * 0.5) / 100;
  const total = subtotal + delivery + taxes;

  function filterCategory(cate) {
    if (cate === "All") {
      setCategory(food_items);
    } else {
      const filter = food_items.filter((item) => item.food_category === cate);
      setCategory(filter);
    }
  }
  return (
    <div className=" bg-slate-200 w-full min-h-screen">
      <Nav />
      <div className="flex flex-wrap justify-center items-center gap-5 w-[100%] ">
        {!input
          ? Categories.map((item) => {
              return (
                <div
                  key={item.id}
                  onClick={() => filterCategory(item.name)}
                  className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-bold text-gray-600 rounded-lg shadow-xl hover:bg-blue-200 cursor-pointer transition-all duration-200"
                >
                  <div>{item.icon}</div>
                  <div>{item.name}</div>
                </div>
              );
            })
          : null}
      </div>
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {category.map((item) => (
          <Card
            food_name={item.food_name}
            id={item.id}
            food_category={item.food_category}
            food_image={item.food_image}
            food_type={item.food_type}
            price={item.price}
          />
        ))}
      </div>
      <div
        className={`w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 ${
          showcart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="w-[100%] flex justify-between items-center">
          <span className="text-pink-400 text-[18px] font-semibold">
            Order Items
          </span>
          <GiCrossMark
            onClick={() => setShowCart(false)}
            className="w-[30px] h-[30px]  text-pink-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600"
          />
        </header>
        <div className="w-full mt-9 flex flex-col gap-8">
          {seletor.map((item, index) => (
            <Card2
              key={index}
              id={item.id}
              food_name={item.food_name}
              food_image={item.food_image}
              food_price={item.food_price}
              qty={item.qty}
            />
          ))}
        </div>
        <div className="w-full border-t-2 border-pink-600 mt-7 flex flex-col gap-4 p-8">
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">
              Subtotal
            </span>
            <span className="text-pink-400 font-semibold text-lg">
              ${subtotal}
            </span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">
              Delievery Fees:
            </span>
            <span className="text-pink-400 font-semibold text-lg">
              ${delivery}
            </span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">Taxes</span>
            <span className="text-pink-400 font-semibold text-lg">
              ${taxes}
            </span>
          </div>
          <div className="w-full flex justify-between items-center p-9">
            <span className="text-2xl text-gray-600 font-semibold">Total</span>
            <span className="text-pink-400 font-semibold text-2xl">
              ${total}
            </span>
          </div>
          <button
            onClick={() => toast("Orderhas been Placed.")}
            className="w-full p-3 rounded-lg bg-pink-500 text-white hover:bg-pink-400 transition-all"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
