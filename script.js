function getRandomColor() {
  const digits = "0123456789ABCDEF";
  let color = "#";

  // Pick six hexadecimal digits, two each for red, green and blue.
  for (let i = 0; i < 6; i++) {
    const index = Math.floor(Math.random() * 16);
    color += digits[index];
  }

  return color;
}

document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");
  const colorCode = document.getElementById("color-code");

  changeColorBtn.addEventListener("click", function () {
    const color = getRandomColor();
    colorBox.style.backgroundColor = color;
    colorCode.textContent = color;
  });
});
