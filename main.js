function seeDiscount() {
  let budget = document.getElementById("budget").value;

  if (budget >= 50000) {
    alert("You qualify for discounts on Acer, Asus, and Lenovo!");
  } else if (budget >= 30000) {
    alert("You can check entry-level gaming laptops from Lenovo.");
  } else {
    alert("Budget too low for gaming laptops. Try increasing it.");
  }
}
