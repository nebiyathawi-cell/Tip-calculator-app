
type BillInputProps = {
  bill: number;
  setBill: (value: number) => void;
};


function BillInput({ bill, setBill }: BillInputProps) {
  return (
  <div className="flex flex-col gap-2">
    <label htmlFor="bill" className="font-bold text-[#5e7a7d]">
      Bill
    </label>

    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ebbbd]">
        $
      </span>

      <input
        id="bill"
        type="number"
        placeholder="0"
        value={bill === 0 ? "" : bill}
        onChange={(event) => setBill(Number(event.target.value))}
        className="w-full rounded-md bg-[#f3f8fb] py-2 pl-10 pr-4 text-right text-xl font-bold text-[#00494d] outline-none focus:ring-2 focus:ring-[#26c0ab]"
      />
    </div>
  </div>
);
}

export default BillInput