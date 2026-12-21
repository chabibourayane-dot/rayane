import { useSelector } from "react-redux";

export function CounterDisplay() {

  const counter = useSelector((state) => state.counter.valueCounter);

  return <h1>{counter}</h1>;
}
