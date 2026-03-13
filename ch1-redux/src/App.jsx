import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decriment,
  increment,
  incrimentByAmount,
} from "./redux/features/CounterSlice";

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const [num, setNum] = useState(5)
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decriment());
        }}
      >
        Decrement
      </button>
      <input type="text" value={num} onChange={(e)=>{
          setNum(e.target.value)
      }}/>
      <button
        onClick={() => {
          dispatch(incrimentByAmount(Number(num)));
        }}
      >
        IncrimentByAmount
      </button>
    </div>
  );
};

export default App;
