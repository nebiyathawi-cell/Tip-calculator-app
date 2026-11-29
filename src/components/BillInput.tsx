
type BillInputProps = {
  bill: number;
  setBill: (value: number) => void;
};


function BillInput({ bill, setBill }: BillInputProps) {
  return (
    <div>
      <label htmlFor="bill">Bill</label>
      <input
  id="bill"
  type="number"
  placeholder="0"
 value={bill === 0 ? "" : bill}
  onChange={(event) => setBill(Number(event.target.value))}
/>
    </div>
  )
}

export default BillInput