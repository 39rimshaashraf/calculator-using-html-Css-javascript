let button = document.querySelectorAll("button");
let string = "";
const input = document.querySelector("input");

Array.from(button).forEach((val) => {
  val.addEventListener("click", (e) => {
    const value = e.target.innerHTML;

    if (value === "=") {
      if (string.trim().endsWith(".")) {
        string += "0";
      }
      string = eval(string || "0").toString();
      input.value = string;
    } else if (value === "AC") {
      string = "";
      input.value = string;
    } else if (value === "DEL") {
      string = string.slice(0, -1);
      input.value = string;
    } else if (value === ".") {
      const currentNumber = string.split(/[+\-*/%]/).pop();
      if (currentNumber.includes(".")) return;
      string += currentNumber === "" ? "0." : ".";
      input.value = string;
    } else {
      string += value;
      input.value = string;
    }
  });
});
