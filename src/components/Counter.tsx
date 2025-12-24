import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { increment, decrement } from "../store/counterSlice";
import logo from "../assets/logo.png";
import image2 from "../assets/Screenshot 2025-12-12 124446.png";
export default function Counter() {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  const urlimage = "https://taw-bio.ir/f/item/image/714nv"

  return (
    
   <div>
       <table className="table-auto">
  <thead>
    <tr>
      <th>Song</th>
      <th>Artist</th>
      <th>Year</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Th</td>
      <td>Malcolm Lockyer</td>
      <td>1961</td>
    </tr>
    <tr>
      <td>Witchy Woman</td>
      <td>The Eagles</td>
      <td>1972</td>
    </tr>
    <tr>
      <td>Shining Star</td>
      <td>Earth, Wind, and Fire</td>
      <td>1975</td>
    </tr>
  </tbody>
</table>
   </div>



    // <div className="p-4">
    //   <h1 className="text-xl">Counter: {value}</h1>
    //   <button
    //     className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
    //     onClick={() => dispatch(increment())}
    //   >
    //     +
    //   </button>
    //   <button
    //     className="bg-red-500 rounded-100 text-white px-4 py-2 "
    //     onClick={() => dispatch(decrement())}
    //   >
    //     -
    //   </button>
    // </div>

  );
}