(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Replace jqPlot canvas + scattered spans with a single unified SVG donut chart
    var chartLi = document.getElementById('fixed-chart-score');
    if (chartLi) {
      var legend = chartLi.querySelector('table.jqplot-table-legend');
      var legendClone = legend ? legend.cloneNode(true) : null;

      chartLi.innerHTML = '';
      chartLi.style.display = 'flex';
      chartLi.style.alignItems = 'center';
      chartLi.style.justifyContent = 'center';
      chartLi.style.gap = '6px';
      chartLi.style.height = '160px';

      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 160 160');
      svg.setAttribute('width', '148');
      svg.setAttribute('height', '148');
      svg.style.cssText = 'flex-shrink:0;filter:drop-shadow(0 3px 5px rgba(0,0,0,0.16));';
      svg.innerHTML =
        // Outer ring (r=61, C=383.3): pink 6 (19.2px at 54..72 deg) + blue 114 (364.1px)
        '<circle cx="80" cy="80" r="61" fill="none" stroke="#f2dcdc" stroke-width="14"/>' +
        '<circle cx="80" cy="80" r="61" fill="none" stroke="#8eaee3" stroke-width="14" stroke-dasharray="364.1 19.2" stroke-dashoffset="-76.7" transform="rotate(-90 80 80)"/>' +
        // Inner ring (r=46, C=289.0) rotated -5deg so 13 starts just left of 12 o'clock
        '<circle cx="80" cy="80" r="46" fill="none" stroke="#4c79c4" stroke-width="14" stroke-dasharray="32.1 256.9" stroke-dashoffset="0" transform="rotate(-95 80 80)"/>' +
        '<circle cx="80" cy="80" r="46" fill="none" stroke="#22b1bf" stroke-width="14" stroke-dasharray="22.5 266.5" stroke-dashoffset="-32.1" transform="rotate(-95 80 80)"/>' +
        '<circle cx="80" cy="80" r="46" fill="none" stroke="#f77c05" stroke-width="14" stroke-dasharray="122.0 167.0" stroke-dashoffset="-54.6" transform="rotate(-95 80 80)"/>' +
        '<circle cx="80" cy="80" r="46" fill="none" stroke="#6fa8dc" stroke-width="14" stroke-dasharray="58.6 230.4" stroke-dashoffset="-176.6" transform="rotate(-95 80 80)"/>' +
        '<circle cx="80" cy="80" r="46" fill="none" stroke="#39b5b0" stroke-width="14" stroke-dasharray="53.8 235.2" stroke-dashoffset="-235.2" transform="rotate(-95 80 80)"/>' +
        // Center circle: 120 졸업기준 학점
        '<circle cx="80" cy="80" r="32" fill="#f3f5f6"/>' +
        '<text x="80" y="72" font-size="14.5" font-weight="700" fill="#222" text-anchor="middle">120</text>' +
        '<text x="80" y="85" font-size="10" font-weight="600" fill="#444" text-anchor="middle">졸업기준</text>' +
        '<text x="80" y="97" font-size="10" font-weight="600" fill="#444" text-anchor="middle">학점</text>' +
        // Segment labels centered cleanly inside each arc
        '<text x="61" y="42" font-size="9" fill="#fff" font-weight="700" text-anchor="middle">15</text>' +
        '<text x="93" y="39" font-size="9" fill="#fff" font-weight="700" text-anchor="middle">13</text>' +
        '<text x="114" y="54" font-size="9" fill="#fff" font-weight="700" text-anchor="middle">9</text>' +
        '<text x="134" y="54" font-size="9" fill="#333" font-weight="700" text-anchor="middle">6</text>' +
        '<text x="95" y="127" font-size="9" fill="#fff" font-weight="700" text-anchor="middle">51</text>' +
        '<text x="35" y="86" font-size="9" fill="#fff" font-weight="700" text-anchor="middle">24</text>' +
        '<text x="27" y="114" font-size="9" fill="#333" font-weight="700" text-anchor="middle">114</text>';

      chartLi.appendChild(svg);
      if (legendClone) {
        legendClone.style.position = 'static';
        legendClone.style.width = 'auto';
        legendClone.style.flexShrink = '0';
        chartLi.appendChild(legendClone);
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
