/* document 로딩 후 진행 */
$(document).ready(function() {

    /* 기능 */

    /* 고정 영역 */
    // 공지사항
    //switchNoticeAreaTab();

    // 학사일정
    //getAcademicScheduleList();

    /* 하단 포틀릿 영역 */
})

/* 기능 */

/* 고정 영역 */
// 공지사항 tab 변경
function switchNoticeAreaTab() {
    var tabLis = $('#content_main_top .board_area_box2 .board_tab_area2 li');
    var noticeAreas = $('#content_main_top .board_area_box2 .board_notice_area');
    tabLis.click(function() {
        tabLis.removeClass('on');
        noticeAreas.removeClass('on');
        var tabId = $(this).attr('class');
        $(this).addClass('on');
        $('#' + tabId).addClass('on');
    });
}

var curr_mm;
var prev_mm;
var next_mm;
var acd_sch_mm;

//학사일정 데이터 가져오기(이전달)
function getPrevAcademicSchedule() {
	getAcademicScheduleList(prev_mm);
}
//학사일정 데이터 가져오기 (다음달)
function getNextAcademicSchedule() {
	getAcademicScheduleList(next_mm);
	
}
// 학사일정 데이터 가져오기
function getAcademicScheduleList(acd_sch_mm) {
    $.ajax({
        type : "post"
        , url : '/mju/AcademicSchedule.eps'        
		, dataType : "json"
		, data: {"acd_sch_mm": acd_sch_mm}
		, cache : false
        , success : function(data) {
            setAcademicScheduleList(data);
        }
        , error : function(poJqXHR, psSts, psErr) {
            // ctt_util.openDialog("$CSAPI.jsMsg("code.common.info")", "$CSAPI.jsMsg("msg.category.004")");
        }
    });
}

// 학사일정 데이터 세팅
function setAcademicScheduleList(data) {
   $('li.cdr_area div.lecture_box').empty();
   $('li.cdr_area div.lecture_box').html('<ul id="main_cdr"></ul>');

    var mainHtml = '';
    var pagerHtml = '';
    var $pager = $('#main_cdr_pager');
    var $mainCdr = $('#main_cdr');
    var length = 0;

    if(data != null) {
		curr_mm = data.acd_sch_mm;
		prev_mm = data.before_mm;
		next_mm = data.after_mm;
		
		var curr_date = curr_mm.substring(0,4)
		   + "." + curr_mm.substring(4,6);
		$("#acd_sch_curr_mm").text(curr_date);
		
        var list = data.academicScheduleList;
        length = list.length;
        if(length > 0) {
            var size = length / 5 > 1 && length % 5 > 0 ? length / 5 : 1;

            for (var i = 0; i < size; i++) {
                if(i == 0) {
                    pagerHtml += '<li data-slide-index="' + i + '" ><a href="#" class="r_btn active">' + (i + 1) + '</a></li>';
                } else {
                    pagerHtml += '<li data-slide-index="' + i + '" ><a href="#" class="r_btn">' + (i + 1) + '</a></li>';
                }
            }

            $.each(list, function (index, item) {
	            var viewUrl = item.viewUrl;
			
                if (index % 5 == 0) {
                    mainHtml += '<li><div class="lecture_bullet"></div>';
                }
                
                 if(viewUrl == '' || typeof viewUrl == 'undefined') {
                    viewUrl = 'https://www.mju.ac.kr/mjukr/262/subview.do';
                    
                    mainHtml += '<dl class="lecture_list"><dt><a href="' + viewUrl + '" target="homepage"><b class="lecture_txt01">' + item.bgnde.substring(5) + '~' + item.endde.substring(5) + '</b> &nbsp;' + item.sj + '</a></dt></dl>';
                } else {
                	//mainHtml += '<dl class="lecture_list"><dt><b class="lecture_txt01">' + item.bgnde.substring(5) + '~' + item.endde.substring(5) + '</b> &nbsp;' + item.sj + '</a></dt></dl>';
                	mainHtml += '<dl class="lecture_list"><dt><a href="#" onclick="javascript:doAcademicScheduleDetailView(\''+viewUrl+'\');"><b class="lecture_txt01">' + item.bgnde.substring(2) + '~' + item.endde.substring(2) + '</b> &nbsp;' + item.sj+ '</a></dt></dl>';
                }
                		
               	//mainHtml += '<dl class="lecture_list"><dt><b class="lecture_txt01">' + item.bgnde.substring(5) + '~' + item.endde.substring(5) + '</b> &nbsp;' + item.sj + '</a></dt></dl>';

                if (index > 0 && index % 5 == 4) {
                    mainHtml += '</li>';
                }

            });
        } else {
            mainHtml += '<li style="text-align: center;">조회된 데이터가 없습니다.</li>';
        }

    } else {
        mainHtml += '<li style="text-align: center;">조회된 데이터가 없습니다.</li>';
    }

    $pager.empty();

    $pager.append(pagerHtml);
    $mainCdr.append(mainHtml);

    // data가 한개 이상이라도 존재해야 사용 가능
    if(length > 0) {
        mainMdrSlider(); // 학사일정 bxslider 추가
    }
}

//상세 페이지 팝업
function doAcademicScheduleDetailView(openUrl){
   	var _width = '600';
    var _height = '550';
    var _left = Math.ceil(( window.screen.width - _width )/2);
    var _top = Math.ceil(( window.screen.height - _height )/2);

   	window.open(openUrl, "AcademicSchedule", 'width='+ _width +', height='+ _height +', left=' + _left + ', top='+ _top);
} 


// 학사일정 bxslider
function mainMdrSlider() {
    /* jquery.bxslider.js */
    if($('#main_cdr').length > 0) {

        $('#main_cdr').bxSlider({
            auto: true, 				// 자동 롤링
            autoHover: true, 			// 마우스 오버시 정지
            pager: true, 				// 하단 페이지 버튼
            controls: true,  			// prev, next 버튼
            autoControls: false, 		// 재생, 정지 버튼
            speed: 300,				// 슬라이드 쇼 속도
            minSlides: 1,				// 최소 슬라이드 수
            maxSlides: 5,				// 최대 슬라이드 수
            slideWidth: $('.cdr_area .lecture_box').width(),				// 슬라이드 너비
            slideMargin: 0, 			// 슬라이드간 margin
            moveSlides: 1, 				// 이동할 페이지 수
            pagerCustom: '#main_cdr_pager', 	// 페이지와 버튼 연계
            touchEnabled: false,
            // 		ticker: true, 				// 자연스럽게 롤링 => auto:false;speed:30000;pager:false; ...
            // 		captions: false, 			// 타이틀
        });
    }
}

/* 하단 포틀릿 영역 */
function getToiMoreUrl(pot_id){
	$.ajax({
		type : "post"
		, url : "/mju/ToiMoreUrl.eps"
		, data: {"pot_id": pot_id}
		, dataType : "json"
		, cache : false
		, success : function (data) {
			var openUrl =  data.dataRes.url;
			
			if(openUrl != null) {
				window.open(openUrl, "_blank");
			}
		}
		, error : function(jqXHR, textStatus, errorThrown) {
			var statusCode = jqXHR.status;
	        if(statusCode == "401") {
	          var rtnObj = $.parseJSON(jqXHR.responseText);
	          if(rtnObj && rtnObj.msg) {
	            alert(rtnObj.msg);
	          }
	        }
		}
	});
}

document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.get('exec') === 'go') {
        // 50ms마다 authLayerShow 함수가 생성되었는지 확인
        const checkExist = setInterval(function() {
            if (typeof authLayerShow === 'function') {
                authLayerShow();
                clearInterval(checkExist); // 함수를 실행했으므로 반복 종료
            }
        }, 50);

        // 5초 동안 함수가 로드되지 않으면 포기 (무한 루프 방지 타임아웃)
        setTimeout(function() {
            clearInterval(checkExist);
        }, 5000);
    }
});