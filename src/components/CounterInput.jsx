import { useDispatch } from "react-redux";
import { decrement, increment, add } from "../store/counterSlice";

export function CounterInput() {
  const dispatch = useDispatch();

  return (
    <div>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(add(5))}>Add</button>
    </div>
  );
}
