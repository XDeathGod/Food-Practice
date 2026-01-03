import React, { createContext, useState } from "react";
import { food_items } from "../food";

export const dataContext = createContext();

function UserContext({ children }) {
  let [input, setInput] = useState("");
  let [category, setCategory] = useState(food_items);
  let [showcart, setShowCart] = useState(false);
  var data = {
    input,
    setInput,
    category,
    setCategory,
    showcart,
    setShowCart,
  };
  return (
    <div>
      <dataContext.Provider value={data}>{children}</dataContext.Provider>
    </div>
  );
}

export default UserContext;
