const celsius = document.getElementById("celsius")
const fahrenheit = document.getElementById("fahrenheit")
const kelvin = document.getElementById("kelvin")
const reset = document.getElementById("reset")


celsius.addEventListener("input", () => {
    if (celsius.value === "") {
        fahrenheit.value = "";
        kelvin.value = "";
        return;
    }

    const digit = parseFloat(celsius.value);

    fahrenheit.value = ((digit * 9 / 5) + 32).toFixed(2);
    kelvin.value = digit + 273.15

})


fahrenheit.addEventListener("input", () => {
    if (fahrenheit.value === "") {
        celsius.value = "";
        kelvin.value = "";
        return;
    }

    const digit = parseFloat(fahrenheit.value);
    celsius.value = ((digit - 32) * (5 / 9)).toFixed(2);
    kelvin.value = ((digit - 32) * (5 / 9) + 273.15).toFixed(2);

})


kelvin.addEventListener("input", () => {
    if (kelvin.value === "") {
        fahrenheit.value = "";
        celsius.value = "";
        return;
    }

    const digit = parseFloat(kelvin.value);
    celsius.value = (digit - 273.15).toFixed(2)
    fahrenheit.value = (((digit - 273.15) * (9 / 5) )+ 32).toFixed(2);




})


reset.addEventListener("click", () => {
    celsius.value = "";
    fahrenheit.value = "";
    kelvin.value = "";
})

