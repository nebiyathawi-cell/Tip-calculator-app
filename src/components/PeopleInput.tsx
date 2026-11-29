import { Users } from "lucide-react";
type PeopleInputProps = {
  people: number;
  setPeople: (value: number) => void;
};
function PeopleInput({ people, setPeople }: PeopleInputProps) {
  const isInvalid = people <= 0;
  return (
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
  <label htmlFor="people" className="font-bold text-[#5e7a7d]">
    Number of People
  </label>

  {isInvalid && (
    <p className="text-sm font-bold text-red-500">
      Can't be zero
    </p>
  )}
</div>
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ebbbd]">
        <Users size={18} />
      </span>
     
      <input
  id="people"
  type="number"
  placeholder="1"
  min="1"
  value={people}
  onChange={(event) => setPeople(Number(event.target.value))}
  aria-invalid={isInvalid}
  className={`w-full cursor-pointer rounded-md bg-[#f3f8fb] py-2 pl-10 pr-4 text-right text-xl font-bold text-[#00494d] outline-none focus:ring-2 ${
    isInvalid
      ? "border-2 border-red-500 focus:ring-red-500"
      : "border-2 border-transparent focus:ring-[#26c0ab]"
  }`}
/>


    </div>
  </div>
);
}

export default PeopleInput