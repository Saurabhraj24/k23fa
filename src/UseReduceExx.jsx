import React, { useReducer } from 'react';

const initialCountState = { count: 0 };

const reducerCount = (state, action) => {
    switch (action.type) {
        case 'addcart':
            return { count: state.count + 1 };

        case 'removecart':
            return state.count > 0 ? { count: state.count - 1 } : state;

        case 'resetcart':
            return { count: 0 };

        case 'applydiscount':
            return { count: Math.floor(state.count * 0.9) };  // 10% discount

        case 'removediscount':
            return { count: Math.ceil(state.count / 0.9) };  // Remove discount

        case 'resetdiscount':
            return { count: 0 };   // Reset to default

        default:
            return state;
    }
};

const UseReduceExx = () => {
    const [state, dispatch] = useReducer(reducerCount, initialCountState);

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Cart Count: {state.count}</h1>

            <button onClick={() => dispatch({ type: 'addcart' })}>Add to Cart</button>
            <button onClick={() => dispatch({ type: 'removecart' })}>Remove from Cart</button>
            <button onClick={() => dispatch({ type: 'resetcart' })}>Reset Cart</button>
            <br /><br />

            <button onClick={() => dispatch({ type: 'applydiscount' })}>Apply Discount</button>
            <button onClick={() => dispatch({ type: 'removediscount' })}>Remove Discount</button>
            <button onClick={() => dispatch({ type: 'resetdiscount' })}>Reset Discount</button>
        </div>
    );
};

export default UseReduceEx;
