import { useSelector, useDispatch } from "react-redux";
import { toggleItem } from "../store/StatusSlice";

export function SystemOptions() {
  const items = useSelector((state) => state.status.items);
  const dispatch = useDispatch();

  return (
    <div className="options-list">
      {items.map((item) => (
        <div key={item.id} className="option-row">
          <span>
            <strong>{item.name}</strong> :{" "}
            <span className={item.active ? "badge badge-on" : "badge badge-off"}>
              {item.active ? "ON" : "OFF"}
            </span>
          </span>
          <button className="btn" onClick={() => dispatch(toggleItem(item.id))}>

            Changer
          </button>
        </div>
      ))}
    </div>
  );
}
