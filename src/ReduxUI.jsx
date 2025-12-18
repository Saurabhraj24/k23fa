// reduxUI.jsx
import React from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import store from "./storee";
import {
  increment,
  decrement,
  incrementByAmount,
} from "./ReduxSlicer";

const CounterUI = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Counter</h1>
      <h2>{count}</h2>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())} style={{ marginLeft: "10px" }}>
        
      </button>
      <br /><br />
      <button onClick={() => dispatch(incrementByAmount(5))}>
        Increment by 5
      </button>
    </div>
  );
};

const ReduxUI = () => {
  return (
    <Provider store={store}>
      <CounterUI />
    </Provider>
  );
};

export default ReduxUI;
