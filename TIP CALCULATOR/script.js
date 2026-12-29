const BillAmount = document.getElementById("bill")
const TipPercentage = document.getElementById("tip")
const Calculate = document.getElementById("cal")
const Total = document.getElementById("total")

Calculate.addEventListener("click",()=>{
    const bill = parseFloat(BillAmount.value);
    const tip =parseFloat(TipPercentage.value)
    const total =bill+((bill*tip)/100);

    Total.textContent=total.toFixed(2)

})