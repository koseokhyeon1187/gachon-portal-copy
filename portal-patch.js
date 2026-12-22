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
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.restore();

        var drawRing = function (rOuter, rInner, segments) {
          var startAngle = -Math.PI / 2;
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

        // Outer ring: 취득 114 (#8baae0) / 미취득 6 (#f5dede)
        drawRing(56, 43, [
          { val: 6, total: 120, color: '#f5dede' },
          { val: 114, total: 120, color: '#8baae0' }
        ]);

        // Inner ring: 전공필수(13), 교양선택(9), 교양계열(51), 교양필수(24), 전공선택(15)
        var innerTotal = 15 + 13 + 9 + 51 + 24;
        drawRing(43, 29, [
          { val: 13, total: innerTotal, color: '#1aafdd' },
          { val: 9, total: innerTotal, color: '#22b1bf' },
          { val: 51, total: innerTotal, color: '#f77c05' },
          { val: 24, total: innerTotal, color: '#004e96' },
          { val: 15, total: innerTotal, color: '#557fc4' }
        ]);

        // Ensure data labels sit cleanly above canvas
        chartLi.querySelectorAll('.jqplot-data-label').forEach(function (el) {
          el.style.zIndex = '5';
          el.style.fontWeight = '700';
          el.style.fontSize = '11px';
        });
      }
    }

    // 2. Populate 나의교육과정 sample rows
    var curTbody = document.getElementById('eXPortal_PTL011Portlet_v0jwin_1_eduYear_dataList');
    if (curTbody && curTbody.innerText.indexOf('등록된 데이터가 없습니다') !== -1) {
      curTbody.innerHTML =
        '<tr><td>1학기</td><td>전필</td><td>CS101</td><td style="text-align:left;padding-left:8px;">컴퓨터공학개론</td><td>3</td></tr>' +
        '<tr><td>1학기</td><td>계교</td><td>GE102</td><td style="text-align:left;padding-left:8px;">파이썬</td><td>3</td></tr>' +
        '<tr><td>2학기</td><td>전필</td><td>CS104</td><td style="text-align:left;padding-left:8px;">C언어</td><td>3</td></tr>' +
        '<tr><td>2학기</td><td>전선</td><td>CS108</td><td style="text-align:left;padding-left:8px;">이산수학</td><td>3</td></tr>';
    }

    // 3. Populate 학사일정 5 items matching original screenshot
    var schedList = document.querySelector('.lecture_area .lecture_list ul, .lecture_area ul.list');
    if (schedList && schedList.children.length <= 2) {
      schedList.innerHTML =
        '<li><a href="javascript:;">[12.08~12.14] 기말고사</a></li>' +
        '<li><a href="javascript:;">[12.15~12.21] 보강기간</a></li>' +
        '<li><a href="javascript:;"><b>[12.21~12.31] 재입학 신청기간</b></a></li>' +
        '<li><a href="javascript:;">[12.22] 동계방학</a></li>' +
        '<li><a href="javascript:;"><b>[12.22~02.26] 미등록 휴학기간</b></a></li>';
    }
  });
})();
