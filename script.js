document.addEventListener("DOMContentLoaded", function () {

  const spinBtn = document.getElementById("spinBtn");
  const wheel = document.getElementById("wheel");
  const resultDiv = document.getElementById("result");

  const prizes = [10,20,30,50,100,10,20,30,50,100,20,30];

  const colors = ["#e53935","#1e88e5","#43a047","#fdd835"];
  const segmentAngle = 360 / prizes.length;

  // Tạo nền vòng quay
  let gradient = "conic-gradient(";
  prizes.forEach((_, i) => {
    const color = colors[i % colors.length];
    gradient += `${color} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg,`;
  });
  gradient = gradient.slice(0, -1) + ")";
  wheel.style.background = gradient;

  // Thêm chữ
  prizes.forEach((prize, i) => {
    const text = document.createElement("div");
    text.innerText = prize;
    text.style.position = "absolute";
    text.style.left = "50%";
    text.style.top = "50%";
    text.style.transformOrigin = "0 0";
    text.style.transform =
      `rotate(${i * segmentAngle + segmentAngle/2}deg) translate(210px) rotate(90deg)`;
    text.style.fontSize = "26px";
    text.style.fontWeight = "bold";
    text.style.color = i % 2 === 0 ? "white" : "black";
    wheel.appendChild(text);
  });

  spinBtn.addEventListener("click", function () {

    if (sessionStorage.getItem("spinResult")) return;

    const randomIndex = Math.floor(Math.random() * prizes.length);
    const prize = prizes[randomIndex];

    const rotateTo =
      360 * 6 + (360 - randomIndex * segmentAngle - segmentAngle/2);

    wheel.style.transform = `rotate(${rotateTo}deg)`;

    setTimeout(() => {
      resultDiv.innerText = "🎉 Bạn trúng: " + prize + "k";
      sessionStorage.setItem("spinResult", prize);
      spinBtn.disabled = true;
    }, 4000);

  });

});