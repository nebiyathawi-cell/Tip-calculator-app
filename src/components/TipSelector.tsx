function TipSelector() {
  return (
    <div>
      <label>Select Tip %</label>

      <div>
        <button type="button">5%</button>
        <button type="button">10%</button>
        <button type="button">15%</button>
        <button type="button">25%</button>
        <button type="button">50%</button>
        <input
          type="number"
          placeholder="Custom"
        />
      </div>
    </div>
  )
}

export default TipSelector