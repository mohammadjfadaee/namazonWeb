import { useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function ListView() {
  const items = useSelector((state: RootState) => state.list.items);

  return (
    <div className="p-4">
      <h2 className="text-xl mb-2">Your List:</h2>

      <ul className="list-disc pl-6">
        {items.map((item, index) => (
          <li key={index} className="mb-1">{item}</li>
        ))}
      </ul>
    </div>
  );
}