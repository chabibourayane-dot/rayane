import { useSelector, useDispatch } from "react-redux";
import { toggleSwitch } from "../store/switchSlice";
import onImage from "../assets/on.png";
import offImage from "../assets/off.png";

export function Switch() {
  const isOn = useSelector((state) => state.switch.isOn);
  const dispatch = useDispatch();

  return (
    <div className="module-box">
      <p className="status-label">
        État :{" "}
        <span className={isOn ? "badge badge-on" : "badge badge-off"}>
          {isOn ? "ON" : "OFF"}
        </span>
      </p>

      <img
        src={isOn ? onImage : offImage}
        alt={isOn ? "Interrupteur ON" : "Interrupteur OFF"}
        className="bulb-img"
      />

      <div>
        <button className="btn" onClick={() => dispatch(toggleSwitch())}>
          Changer l&apos;état
        </button>
      </div>
    </div>
  );
}
