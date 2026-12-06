const menus = ["抹茶ラテ", "濃茶", "抹茶パフェ"];

const button = document.querySelector("#recommend-btn");
const result = document.querySelector("#recommend");

button.addEventListener("click", function () {
  const index = Math.floor(Math.random() * menus.length);
  result.textContent = "今日のおすすめは「" + menus[index] + "」です！";
});
