
type PeopleInputProps = {
  people: number;
  setPeople: (value: number) => void;
};
function PeopleInput({ people, setPeople }: PeopleInputProps) {
  return (
    <div>
      <label htmlFor="people">Number of People</label>
      <input
        id="people"
        type="number"
        placeholder="1"
        value={people}
        min="1"
onChange={(event) => setPeople(Number(event.target.value))}
      />
    </div>
  )
}

export default PeopleInput