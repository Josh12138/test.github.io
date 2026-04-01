// 按钮功能
function sayHello() {
  document.getElementById("message").textContent =
    "Welcome to Josh's sci-fi world 🚀";
}

// 夜间模式
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// 粒子背景
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 1 },
    line_linked: {
      enable: true,
      distance: 150
    }
  }
});