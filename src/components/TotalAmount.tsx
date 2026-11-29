type TotalAmountProps = {
 totalAmount : number;
  setTotalAmount: (value: number) => void;
};


function TotalAmount({totalAmount ,  setTotalAmount }: TotalAmountProps ){
    return <div>
<h2>TotalAmount</h2>
      <p>/ person</p>
      <p>$0.00</p>

    </div>
}
export default TotalAmount