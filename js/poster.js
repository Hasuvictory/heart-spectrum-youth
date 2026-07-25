/* Canvas 海报只展示非敏感摘要，不显示具体答案和男女向分数。 */
(function () {
  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var words = String(text).split("");
    var line = "";
    var lines = [];

    words.forEach(function (word) {
      var test = line + word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);

    lines.slice(0, maxLines || lines.length).forEach(function (item, index) {
      ctx.fillText(item, x, y + index * lineHeight);
    });
  }

  function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawPoster(canvas, report) {
    if (!canvas || !report) return null;
    var ctx = canvas.getContext("2d");
    canvas.width = 1080;
    canvas.height = 1440;

    var bg = ctx.createLinearGradient(0, 0, 1080, 1440);
    bg.addColorStop(0, "#2A001F");
    bg.addColorStop(0.48, "#15002A");
    bg.addColorStop(1, "#071D32");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1440);

    ctx.strokeStyle = "rgba(255,61,154,0.30)";
    ctx.lineWidth = 8;
    for (var i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(540, 310, 170 + i * 58, 92 + i * 30, -0.28, 0, Math.PI * 2);
      ctx.stroke();
    }

    var pulse = ctx.createLinearGradient(100, 500, 980, 700);
    pulse.addColorStop(0, "#FF006E");
    pulse.addColorStop(0.5, "#9D4DFF");
    pulse.addColorStop(1, "#25E0C8");
    ctx.strokeStyle = pulse;
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(100, 620);
    ctx.bezierCurveTo(230, 320, 398, 760, 548, 548);
    ctx.bezierCurveTo(700, 332, 810, 730, 980, 420);
    ctx.stroke();

    roundedRect(ctx, 86, 112, 908, 1110, 28);
    ctx.fillStyle = "rgba(35,7,48,0.82)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,61,154,0.56)";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#25E0C8";
    ctx.font = "700 42px sans-serif";
    ctx.fillText("亲密吸引力光谱测试", 136, 210);

    ctx.fillStyle = "#FFF7FF";
    ctx.font = "800 72px sans-serif";
    wrapText(ctx, report.name, 136, 380, 808, 88, 2);

    ctx.fillStyle = "#D8C7E8";
    ctx.font = "400 36px sans-serif";
    wrapText(ctx, report.posterLine, 136, 560, 780, 54, 4);

    ctx.fillStyle = "#FFF7FF";
    ctx.font = "700 34px sans-serif";
    ctx.fillText("此刻可以温柔观察的关键词", 136, 780);

    var colors = ["#FF006E", "#9D4DFF", "#25E0C8"];
    report.keywords.slice(0, 3).forEach(function (keyword, index) {
      var x = 136;
      var y = 835 + index * 92;
      roundedRect(ctx, x, y, 420, 62, 18);
      ctx.fillStyle = colors[index];
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 30px sans-serif";
      ctx.fillText(keyword, x + 28, y + 42);
    });

    ctx.fillStyle = "#D8C7E8";
    ctx.font = "400 28px sans-serif";
    wrapText(ctx, "这种结果不等于固定身份。你不需要立刻给自己贴标签，也不需要把结果分享给任何人。", 136, 1130, 800, 42, 3);

    ctx.fillStyle = "#FFF7FF";
    ctx.font = "700 30px sans-serif";
    ctx.fillText("不急着定义自己，先听懂心动的声音。", 136, 1304);

    return canvas.toDataURL("image/png");
  }

  window.HeartPoster = {
    drawPoster: drawPoster
  };
})();
