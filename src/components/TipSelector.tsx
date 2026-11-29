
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
  onClick={() => setTipPercentage(5)}
>
  5%
</button>
        <button
  type="button"
  onClick={() => setTipPercentage(10)}
>
  10%
</button>
        <button
  type="button"
  onClick={() => setTipPercentage(15)}
>
  15%
</button>
        <button
  type="button"
  onClick={() => setTipPercentage(25)}
>
  25%
</button>
        <button
  type="button"
  onClick={() => setTipPercentage(50)}
>
  50%
</button>
        <input
          type="number"
          placeholder="Custom"
        />
      </div>
    </div>
  )
}

export default TipSelector