
type TipSelectorProps = {
  tipPercentage: number;
  setTipPercentage: (value: number) => void;
};
function TipSelector({ tipPercentage, setTipPercentage }: TipSelectorProps) {
  return (
    <div>
      <label>Select Tip %</label>

      <div>
        <button
  type="button"
  className={tipPercentage === 5 ? "selected" : ""}
  onClick={() => setTipPercentage(5)}
>
  5%
</button>
        <button
  type="button"
  className={tipPercentage === 10 ? "selected" : ""}
  onClick={() => setTipPercentage(10)}
>
  10%
</button>
        <button
  type="button"
  className={tipPercentage === 15 ? "selected" : ""}
  onClick={() => setTipPercentage(15)}
>
  15%
</button>
        <button
  type="button"
  className={tipPercentage === 25 ? "selected" : ""}
  onClick={() => setTipPercentage(25)}
>
  25%
</button>
        <button
  type="button"
  className={tipPercentage === 50 ? "selected" : ""}
  onClick={() => setTipPercentage(50)}
>
  50%
</button>
        <input
  type="number"
  placeholder="Custom"
  min="0"
  value={tipPercentage === 0 ? "" : tipPercentage}
  onChange={(event) => setTipPercentage(Number(event.target.value))}
/>
      </div>
    </div>
  )
}

export default TipSelector