// 1. 先配置 Hypothes.is 参数
window.hypothesisConfig = function () {
  return {
    showHighlights: true, // 是否默认显示页面高亮（不想一开始显示可改 false）
    sideBySide: {
      mode: "manual", // 关键：禁用自动挤压网页布局，改为侧边悬浮覆盖
      isActive: function () {
        return false; // 告诉 Hypothes.is 当前未处于并排挤压模式
      },
    },
  };
};

// 2. 配置就绪后，再异步加载官方脚本
(function () {
  const script = document.createElement("script");
  script.src = "https://hypothes.is/embed.js";
  script.async = true;
  document.head.appendChild(script);
})();