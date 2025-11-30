import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { increment, decrement } from "../store/counterSlice";

export default function Counter() {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="p-4">

      <h1 className="text-xl">Counter: {value}</h1>

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        onClick={() => dispatch(increment())}
      >
        +
      </button>

      <button
        className="bg-red-500 rounded-100 text-white px-4 py-2 "
        onClick={() => dispatch(decrement())}
      >
        -
      </button>
    </div>
  );
}