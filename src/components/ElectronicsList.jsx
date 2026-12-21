import { useSelector, useDispatch } from "react-redux";
import {
  setIncome,
  toggleSelectItem,
  incrementQuantity,
  decrementQuantity,
} from "../store/electronicsSlice";

export function ElectronicsList() {
  const { items, income } = useSelector((state) => state.electronics);
  const dispatch = useDispatch();

  const selectedCount = items.filter((item) => item.selected).length;
  const totalPrice = items.reduce(
    (sum, item) => (item.selected ? sum + item.price * item.quantity : sum),
    0
  );
  const remaining = income - totalPrice;

  return (
    <div className="electronics-box">
      <div className="income-box">
        <label htmlFor="income-input">
          <strong>Income entré (DH) :</strong>
        </label>
        <input
          id="income-input"
          type="number"
          min="0"
          className="income-input"
          value={income === 0 ? "" : income}
          placeholder="Entrer votre montant..."
          onChange={(e) => dispatch(setIncome(e.target.value))}
        />
      </div>

      <div className="options-list">
        {items.map((item) => {
          const subtotal = item.selected ? item.price * item.quantity : 0;

          return (
            <div
              key={item.id}
              className={`electronics-row ${item.selected ? "selected-row" : ""}`}
            >
              <label className="item-info">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => dispatch(toggleSelectItem(item.id))}
                />
                <div>
                  <strong>{item.name}</strong>
                  <div className="unit-price">{item.price} DH / unité</div>
                </div>
              </label>

              <div className="qty-controls">
                <button
                  className="btn btn-sm"
                  onClick={() => dispatch(decrementQuantity(item.id))}
                >
                  -
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  className="btn btn-sm"
                  onClick={() => dispatch(incrementQuantity(item.id))}
                >
                  +
                </button>
              </div>

              <div className="subtotal">
                <strong>{subtotal} DH</strong>
              </div>
            </div>
          );
        })}
      </div>

      <div className="summary-box">
        <div className="summary-line">
          <span>Articles choisis :</span>
          <strong>{selectedCount}</strong>
        </div>
        <div className="summary-line">
          <span>Income entré :</span>
          <strong>{income} DH</strong>
        </div>
        <div className="summary-line">
          <span>Prix Total :</span>
          <strong>{totalPrice} DH</strong>
        </div>
        <hr className="summary-divider" />
        <div className="summary-line">
          <span>Reste :</span>
          <strong className={remaining >= 0 ? "text-ok" : "text-danger"}>
            {remaining} DH {remaining < 0 && "(Solde insuffisant)"}
          </strong>
        </div>
      </div>
    </div>
  );
}
