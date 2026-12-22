(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Draw the 2-ring donut centered on .canvas-bg (89, 57 on the 220x127 canvas)
    var chartLi = document.getElementById('fixed-chart-score');
    if (chartLi) {
      var canvases = chartLi.querySelectorAll('canvas.jqplot-series-canvas');
      var targetCanvas = canvases[canvases.length - 1] || chartLi.querySelector('canvas');
      if (targetCanvas) {
        var ctx = targetCanvas.getContext('2d');
        ctx.clearRect(0, 0, targetCanvas.width, targetCanvas.height);
        var cx = 89;
        var cy = 57;

        // Soft shadow under donut
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.18)';
        ctx.shadowBlur = 7;
        ctx.shadowOffsetY = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.restore();

        var drawRing = function (rOuter, rInner, startDeg, segments) {
          var startAngle = (startDeg * Math.PI) / 180;
          segments.forEach(function (seg) {
            var angle = (seg.val / seg.total) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter, startAngle, startAngle + angle);
            ctx.arc(cx, cy, rInner, startAngle + angle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = seg.color;
            ctx.fill();
            startAngle += angle;
          });
        };

        // Outer ring: 6 (미취득, pink) at ~1:30-2:30, 114 (취득, soft blue) for the rest
        drawRing(56, 43, -45, [
          { val: 6, total: 120, color: '#f2dcdc' },
          { val: 114, total: 120, color: '#9bb6e4' }
        ]);

        // Inner ring: 13 (top-right), 9 (right), 51 (bottom), 24 (left), 15 (top-left)
        var innerTotal = 13 + 9 + 51 + 24 + 15;
        drawRing(43, 29, -90, [
          { val: 13, total: innerTotal, color: '#4c79c4' },
          { val: 9, total: innerTotal, color: '#22b1bf' },
          { val: 51, total: innerTotal, color: '#f77c05' },
          { val: 24, total: innerTotal, color: '#6fa8dc' },
          { val: 15, total: innerTotal, color: '#39b5b0' }
        ]);

        // Position data labels cleanly inside each ring
        var labels = chartLi.querySelectorAll('.jqplot-data-label');
        labels.forEach(function (el) {
          el.style.zIndex = '5';
          el.style.fontWeight = '700';
          el.style.fontSize = '11px';
          var txt = el.textContent.trim();
          if (txt === '114' || txt === '6') {
            el.style.color = '#333';
          } else {
            el.style.color = '#fff';
          }
        });
      }
    }

    // 2. Remove duplicate text nodes/spans inside #quick_menu_area
    document.querySelectorAll('#quick_menu_area ul li').forEach(function (li) {
      var links = li.querySelectorAll('a');
      for (var i = 1; i < links.length; i++) {
        links[i].remove();
      }
      var spans = li.querySelectorAll('span.quick_tit');
      for (var j = 1; j < spans.length; j++) {
        spans[j].remove();
      }
    });

    // 3. Populate 나의교육과정 sample rows
    var curTbody = document.getElementById('eXPortal_PTL011Portlet_v0jwin_1_eduYear_dataList');
    if (curTbody && curTbody.innerText.indexOf('등록된 데이터가 없습니다') !== -1) {
      curTbody.innerHTML =
        '<tr><td>1학기</td><td>전필</td><td>CS101</td><td style="text-align:left;padding-left:8px;">컴퓨터공학개론</td><td>3</td></tr>' +
        '<tr><td>1학기</td><td>계교</td><td>GE102</td><td style="text-align:left;padding-left:8px;">파이썬</td><td>3</td></tr>' +
        '<tr><td>2학기</td><td>전필</td><td>CS104</td><td style="text-align:left;padding-left:8px;">C언어</td><td>3</td></tr>' +
        '<tr><td>2학기</td><td>전선</td><td>CS108</td><td style="text-align:left;padding-left:8px;">이산수학</td><td>3</td></tr>';
    }
  });
})();
