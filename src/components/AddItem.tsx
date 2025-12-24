
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { AppDispatch } from "../store/store";
// import { addItem } from "../store/listSlice";

// export default function AddItem() {
//   const [text, setText] = useState("");
//   const dispatch = useDispatch<AppDispatch>();

//   const handleAdd = () => {
//     if (text.trim().length === 0) return;
//     dispatch(addItem(text));
//     setText("");
//   };

//   return (
//     <div className="p-4">
//       <input
//         className="border px-3 py-2 rounded mr-2"
//         placeholder="Add item..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       <button
//         onClick={handleAdd}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         Add
//       </button>
//     </div>
//   );
// }


import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store";
import { addItem } from "../store/listSlice";

export function AddItem () {
  const [text, setText] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const handleAdd = () => {
    if (text.trim().length === 0) return;
    dispatch(addItem(text));
    setText("");
  };

    return (
       <div className="p-4">
      <input
        className="border px-3 py-2 rounded mr-2"
        placeholder="Add item..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
    )

}