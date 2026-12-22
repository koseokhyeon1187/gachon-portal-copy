 /********************************************************************
                  Portal Main Commoxn Function.
 ********************************************************************/





/********************************************************************
 * 글로벌 변수
 * _G_LOCALE				다국어 처리
 * _G_IS_MOBILE				모바일 유무(Mobile : true, PC : false)
 * _G_PORTLET_RESIZE_ARR	포틀릿 리사이즈를 위한 배열
 * _G_FIXED_CDR_CURR_IDX	CDR 현재 슬라이드 인덱스
 * _G_FIXED_CDR_SLIDE_H		CDR 현재 슬라이드 높이
 * _G_FIXED_SCH_SLIDE_H		학사일정 현재 슬라이드 높이
 * _G_FIXED_SCH_DEFAULT_H	학사일정 디폴트 높이
 * _G_FIXED_SCH_SLIDE		학사일정 슬라이드 객체
 * _G_FIXED_BOARD_TYPE		고정영역 공지사항 타입(comBoardList) 
 ********************************************************************/
var _G_LOCALE = "";
var _G_IS_MOBILE = !!navigator.userAgent.match(".*(LG|SAMSUNG|Samsung|iPhone|ipod|Android|Windows CE|BlackBerry|Symbian|Windows Phone|webOS|Opera Mini|Opera Mobi|POLARIS|IEMobile|lgtelecom|nokia|SonyEricsson).*") ;
var _G_PORTLET_RESIZE_ARR = [];
var _G_FIXED_CDR_CURR_IDX = 0;
var _G_FIXED_CDR_SLIDE_H = 0;
var _G_FIXED_SCH_SLIDE_H = 0;
var _G_FIXED_SCH_DEFAULT_H = 0;
var _G_FIXED_SCH_SLIDE;
var _G_FIXED_BOARD_TYPE = "comBoardList";

$(document).ready(function(){
	//getLocale();
	
	fixedCom("board", $("dl.fixed-noti dd:nth-child(1) li:nth-child(1)").data("cid"));
	fixedComScriptBoard();
	
});

$(window).load(function(){
	//portletWidowResize();
});


/********************************************************************
 * 고정영역 : 공통
 * fixedCom()						고정영역(통합)
 * fixedComBoard()					공지사항
 * fixedComScriptBoard()			공지사항 스크립트
 * fixedComMsg()					포털 쪽지
 * fixedComMailCnt()				웹메일 건수
 * fixedComGwCnt()					그룹웨어 미결/진행 건수
 * fixedComLibCnt()					도서 대출/연체 건수
 * fixedComCounselingCnt()			상담신청 건수
 * fixedComSchoolSchList()			학사일정
 * fixedComScriptSchoolSchList()	학사일정 스크립트
 * fixedComBanner()					외부인 배너
 ********************************************************************/
function fixedCom(role, cid){
	var fixedItems;
	if(role == "STUD"){
		fixedItems = ["mail","studUropYN"];/*, "lib"];*/
		
	} else if(role == "PROF"){
		fixedItems = ["mail","aprv","bojikCnt","ezYN","profUropYN"];
		
	} else if(role == "EMP"){
		fixedItems = ["mail","aprv","ezYN"];
		
	} else if(role == "GUEST"){
		fixedItems = ["banner"];
		
	} else if(role == "board"){
		fixedItems = ["board"];
		
	} else if(role == "noti"){
		fixedItems = ["noti"];
	} else if(role == "jungbo"){
		fixedItems = ["jungbo"];
	} else if(role == "bogangStud"){
		fixedItems = ["bogangStud"];
	} else if(role == "bogangPROF"){
		fixedItems = ["bogangPROF"];
	}
	
	var itemIdx = 0;
	var params = "";
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	// 공지사항
	if(!!cid){
		$("<input>").attr({
			type : "hidden",
			name : "cid",
			value : cid
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedCom.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){
			if(role == "STUD"){
				fixedComMailCnt(data.mailCnt); // 웹메일 건수
				//fixedComLibCnt(role, data.libLoanCnt, data.libOverdueCnt); // 도서 대출/연체 건수
				console.log("테스트용 학생"+data.studUropYN );
				if(data.studUropYN != 'Y'){
					$('#fixedUropStud').hide();
				}
			 	
			} else if(role == "PROF" || role == "EMP"){
				fixedComMailCnt(data.mailCnt); // 웹메일 건수
			 	//fixedComLibCnt(role, data.libLoanCnt, data.libOverdueCnt); // 도서 대출/연체 건수
				if(role == "EMP") {
					fixedComGwCnt(data.aprvCnt);
					if(data.ezYN != 'Y'){
						$('#ez').hide();
					}
				}else if(role == "PROF"){
					console.log("테스트용 교원"+data.profUropYN );
					if(data.bojikCnt>0){
					   fixedComGwCntBojik(data.aprvCnt);
					}if(data.ezYN != 'Y'){
						//$('#ez').hide()
					}
					if(data.profUropYN != 'Y'){
						$('#fixedUropProf').hide();
					}
					
				}
			 	
			} else if(role == "GUEST"){
				fixedComBanner(data.bannerList); // 배너 롤링
				
			} else if(role == "board"){
				fixedComBoard(data.boardList); // 공지사항
//				sort();
				
			} else if(role == "noti"){
				if(!!data.notiList.boardList){
					fixedNotifierContent(role, "boardList", data.notiList.boardList); // 알리미
				}
				if(!!data.notiList.classList){
					fixedNotifierContent(role, "classList", data.notiList.classList); // 알리미
				}
				if(!!data.notiList.calendarList){
					fixedNotifierContent(role, "calendarList", data.notiList.calendarList); // 알리미
				}
				fixedActiveCycleNoti();
				
			} else if(role == "msg"){
				fixedComMsg(role, data.msg); // 쪽지
			} else if(role == "jungbo"){
				if(!!data.jungboList.jungboList){
					fixedNotifierContent(role, "jungboList", data.jungboList.jungboList); // 알리미
				}
				fixedActiveCycleNoti();
			} else if(role == "bogangPROF"){
				if(!!data.bogangList){
					fixedNotifierContent(role, "bogangList", data.bogangList.BogangList); // 알리미
					fixedNotifierContent(role, "hugangList", data.bogangList.HugangList); // 알리미
				}
				fixedActiveCycleNoti();
			} else if(role == "bogangStud"){
				if(!!data.bogangList){
					fixedNotifierContent(role, "bogangList", data.bogangList.BogangList); // 알리미
					fixedNotifierContent(role, "hugangList", data.bogangList.HugangList); // 알리미
					
				}
				fixedActiveCycleNoti();
			}

		},
		error 		: function (error) {
		}
	});
}



function fixedComBoard(comBoardList){
	var boardList = comBoardList;
	var htmlStr = "";
	
	if(!!boardList && boardList.length == 0){
		htmlStr = '<li><dl><dt title="등록된 데이터가 없습니다.">등록된 데이터가 없습니다.</dt></dl></li>';
	}
	
	while(!$.isEmptyObject(boardList)){
		var list = boardList.shift();
		var article_no = list.article_no;
		var article_title = list.article_title;
		var campus_id = list.campus_id;
		var campus_nm = list.campus_nm;
		var category_id = list.category_id;
		var category_nm = list.category_nm;
		var create_dt = list.create_dt.replace(/-/g, ".");
		var url = list.menu_url;
		var announ_yn = list.announ_yn;
		
		htmlStr += '<li class="announ_' + announ_yn +'" data-cid="' + category_id + '"><dl><dt title="' + article_title + '"><a onclick="fixedBrsOpen(this);" data-url="' + url + '" data-target="홈페이지">';
		if(!!campus_id){
			htmlStr += '<span class="';
			if(campus_id == "1"){
				htmlStr += 'color02"';
			} else if(campus_id == "2"){
				htmlStr += 'color03"';
			} else {
				htmlStr += 'color01"';
			}
			htmlStr += '>' + '[' + campus_nm + ']</span> '; 
		}
		htmlStr += article_title + '</a></dt>';
		htmlStr += '<dd>' + create_dt + '</dd></dl></li>';
	}
	
	$("dl.fixed-noti dd:nth-child(2) ul").html(htmlStr);
	
}



function fixedComScriptBoard(){
	$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/4006/subview.do");
	
	// 목록 클릭, [+]클릭
	$(".board_box p.btn a").on("click", function(){
		var url = $(this).attr("data-url");
		var target = "www";
		var option = "";
		
		window.open(url, target, option);
	});

	// 탭클릭
	$("dl.fixed-noti dd:nth-child(1) li").on("click", function(){
		$(this).parent("ul").children("li").removeClass("on");
		$(this).addClass("on");
		
		var cid = $(this).data("cid");
		fixedCom("board", cid);
		
		if(cid == '464'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/pr/1443/subview.do");
		}else if(cid == '475'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/3104/subview.do");
		}else if(cid == '478'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/1146/subview.do");
		}else if(cid == '479'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/1147/subview.do");
		}else if(cid == '480'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/1148/subview.do");
		}else if(cid == '742'){
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/4008/subview.do");
		}else{
			$(".board_box p.btn a").attr("data-url", "https://www.gachon.ac.kr/kor/4006/subview.do");
		}
	});
}

function sort(){
	
    var $ul = $('#ol');
    $ul.prepend($ul.find('li.announ_Y'));
        
        
  
}

function fixedBrsOpen(obj){
	var url = $(obj).attr("data-url");
	var target = $(obj).attr("data-target");
	var option = "";
	
	window.open(url, target, option);
}

function fixedComMsg(data, role){
	var totalCnt = data.totalCnt;
	var unreadCnt = data.unreadCnt;
	var list = data.msgList;

	var htmlStr = "";
	if(!!list && list.length > 0){
		for(var idx in list){
			if(idx > 1) break;
			
			var msg = list[idx];
			var msgId = msg.msg_id;
			var creDt = msg.cre_dt;
			var receiverId = msg.receiver_id;
			var msgTitle = msg.msg_title;
			var msgContent = msg.msg_content;
			var receiverName = msg.receiver_name;
			var senderName = msg.sender_name;
			
			if(role == "STUD"){
				htmlStr += '<li onclick="fixedClickMsg(' + msgId + ');"><a>' + msgTitle + '</a></li>';
			} else {
				htmlStr += '<dl onclick="javascript:fixedClickMsg(' + msgId + ');">';
				htmlStr += '  <dd><a>' + msgTitle + '</a></dd>';
				htmlStr += '</dl>';
			}
		}
	} else {
		if(role == "STUD"){
			htmlStr += '<li>받은 쪽지가 없습니다.</li>';
		} else {
			htmlStr += '<dl><dd>받은 쪽지가 없습니다.</dd></dl>';
		}
	}
	
	if(role == "STUD"){
		$(".note_box ul").html(htmlStr);
	} else {
		$(".board_info_box ul li:nth-child(2)").html(htmlStr);
	}
}

function fixedComMailCnt(paramData){
	var state = paramData.state;
	var mailCnt = paramData.mailCnt;
/*	var mail_pc_url = paramData.mail_pc_url;
	var mail_mobile_url = paramData.mail_mobile_url;*/
	var openUrl = "/gc/common/CloudMail.eps?target=gmail";
	/*var openUrl = mail_pc_url;*/
/*	if(_G_IS_MOBILE){
		openUrl = mail_mobile_url;
	}*/
	if(state == "true") {
		$(".fixed-mail-cnt").append('<a onclick="fixedMoveMainUrl(this);" data-url="' + openUrl + '" data-target="mail"><span><em>' + mailCnt + '</em> 건</span></a>');
	}
		
		$.ajax({
			type 		:"post",
			url 		: "/gc/common/GMailAccountCheck.eps",
			data 		: $("#fixedForm").serialize(),
			dataType 	: "json",
			async 		: true,
			success 	: function(data){
				if(data.remover ==true){
					if(data.result  == true && data.acceptedUser  == true){
						$('li.fixed-mail-cnt').remove();				
					}else if(data.result  == true && data.acceptedUser  == false){
						$('li.fixed-mail-cnt').remove();				
					}else if(data.result  == false && data.acceptedUser  == true){
						$('.fixed-mail-cnt a').remove();
						$(".fixed-mail-cnt").append('<a onclick="genGmailAccount();"><span><em>아이디생성</span></a>')
					}else{
//						$(".fixed-mail-cnt").append('<a onclick="genGmailAccount();"><span><em>아이디생성</span></a>')
						$(".fixed-mail-cnt").html('<a onclick="fixedMoveMainUrl(this);" data-url="' + openUrl + '" data-target="mail"><span><em>' + mailCnt + '</em> 건</span></a>');
						
					}
					
					
				}else if(data.remover ==false && state == "false"){
					$('li.fixed-mail-cnt').remove();	
				}
				
			},
			error 		: function (error) {
			}
		});
		
		
	
}

function genGmailAccount(){
	var link = document.location.href; 
	if(link.indexOf('devportal.gachon.ac.kr')>-1 ||link.indexOf('192.9.9.98')>-1){
		
		alert('운영서버에서 진행해 주세요.\n주소: portal.gachon.ac.kr')
		return
	}
	if(confirm("학생 또는 졸업자(대상:2019.8월 이후 졸업자)는 gmail.com 에서 아이디@gachon.ac.kr 로 로그인하여 사용가능합니다.\n계정을 생성하시겠습니까?")){
		$.ajax({
			type 		:"post",
			url 		: "/gc/common/GenGMailAccount.eps",
			data 		: $("#fixedForm").serialize(),
			dataType 	: "json",
			async 		: true,
			success 	: function(data){
				if(data.result == true){
					alert("학생(졸업생) Gmail 계정 생성 성공되었습니다.\n" + "◆아이디: "+data.account+ "\n◆초기 비밀번호: " + data.pwd +'\n메일 접속은 https://www.gmail.com 에서만 가능합니다.\n\n비밀번호 변경이 필요한 경우, 우측 상단의 둥근모양의 신분 버튼 클릭후 "정보수정"메뉴에서 비밀번호 변경을 하시면 됩니다');
					alert("학생(졸업생) Gmail 계정 생성 성공되었습니다.\n" + "◆아이디: "+data.account+ "\n◆초기 비밀번호: " + data.pwd +'\n메일 접속은 https://www.gmail.com 에서만 가능합니다.\n\n비밀번호 변경이 필요한 경우, 우측 상단의 둥근모양의 신분 버튼 클릭후 "정보수정"메뉴에서 비밀번호 변경을 하시면 됩니다');
					alert("학생(졸업생) Gmail 계정 생성 성공되었습니다.\n" + "◆아이디: "+data.account+ "\n◆초기 비밀번호: " + data.pwd +'\n메일 접속은 https://www.gmail.com 에서만 가능합니다.\n\n비밀번호 변경이 필요한 경우, 우측 상단의 둥근모양의 신분 버튼 클릭후 "정보수정"메뉴에서 비밀번호 변경을 하시면 됩니다');
					$('li.fixed-mail-cnt').remove();
				}else{
					  var obj = JSON.parse(data.msg);
				         if(obj[0].reason == "duplicate"){
				            alert(data.account + "은 이미 존재하는 계정입니다\n메일 접속은 가천포털시스템이 아닌,\nwww.gmail.com 에서만 가능합니다.");
				         }
				         else{
							alert('시스템 오류입니다.\n디지털정보처에 연락하세요.\n031-750-5545');
				         }
				}
			},
			error 		: function (error) {
			}
		});
	}
}

//직원 :: 휴가일수
function fixedEmpVacCnt(paramData){
	var state = paramData.length > 0;
	
	
/*	var mail_pc_url = paramData.mail_pc_url;
	var mail_mobile_url = paramData.mail_mobile_url;*/
//	var openUrl = "/gc/common/CloudMail.eps?target=gmail";
	/*var openUrl = mail_pc_url;*/
	if(!_G_IS_MOBILE){
		$('.state_box').css("margin-top","27px");
	}
	if(state) {
		var leftover_holi_days_cnt = paramData[0].leftover_holi_days_cnt;
		var total_holi_days_cnt = paramData[0].total_holi_days_cnt;
		$(".fixed-vac-cnt").append('<a onclick="aprvUrl(this);" data-url="https://info.gachon.ac.kr/exsignon/sso/sso_index.jsp?directApp=14&enc=" data-target="mail"><span><em>' + leftover_holi_days_cnt +'/'+ total_holi_days_cnt + '</em> 일</span></a>');
	} else {
		$(".fixed-vac-cnt").append('<a onclick="aprvUrl(this);" data-url="https://info.gachon.ac.kr/exsignon/sso/sso_index.jsp?directApp=14&enc=" data-target="mail"><span><em>0/0 </em>일</span></a>');
	}
}

function fixedGenGmail(){
	var link = document.location.href; 
	if(link.indexOf('devportal.gachon.ac.kr')>-1 ||link.indexOf('192.9.9.98')>-1){
		
		alert('운영서버에서 진행해 주세요.\n주소: portal.gachon.ac.kr')
		return
	}
	var params = "";
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/GenGmail.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){

			// 3대지표
			fixedDrawPointer(data.pointer);
		},
		error 		: function (error) {
		}
	});
}

function onGenPopup(url, target, width, height, scrollYn, resizableYn) {
	var scrollbars = (scrollYn == null) ? "auto" : scrollYn;
	var resizable = (resizableYn == null) ? "auto" : resizableYn;

	var parentX = window.screenTop;
	var parentY = window.screenLeft;

	if (parentX == null) {
		parentX = window.screenX;
	}

	if (parentY == null) {
		parentY = window.screenY;
	}

	var option = 'width=' + width + ',top=' + (parentX + 100) + ',left='
			+ (parentY + 100) + ',height=' + height + ',scrollbars='
			+ scrollbars + ',resizable=' + resizable;
	var targetNm = (target == null) ? "_popup" : target;

	var popup = window.open(url, targetNm, option);
	popup.focus();
}


function fixedComGwCnt(data){
//	var openUrl = "https://ngw.gachon.ac.kr/exsignon/sso/sso_idp_login.jsp?RelayState=https://ngw.gachon.ac.kr";
	var openUrl = "https://ngw.gachon.ac.kr/exsignon/sso/sso_index.jsp?redirectUrl=https://ngw.gachon.ac.kr/ezNewPortal/newPortalMain.do";
	var htmlStr = "";
	var aprcnt = 0;
	var docnt = 0;
	
	if(!!data && data.length > 0){
		for(var idx in data){
			aprcnt = data[idx].aprcnt == null ? 0 : data[idx].aprcnt;
			docnt = data[idx].docnt == null ? 0 : data[idx].docnt;
		}
	}
	$(".fixed-lib-cnt").append('<a onclick="fixedMoveMainUrl(this);" data-url="' + openUrl + '" data-target="aprv"><span><em>' + docnt + '/' + aprcnt + '</em> 건</span></a>');
}

function fixedComGwCntBojik(data){
//	var openUrl = "https://ngw.gachon.ac.kr/exsignon/sso/sso_idp_login.jsp?RelayState=https://ngw.gachon.ac.kr";
	var openUrl = "https://ngw.gachon.ac.kr/exsignon/sso/sso_index.jsp?redirectUrl=https://ngw.gachon.ac.kr/ezNewPortal/newPortalMain.do";
	var htmlStr = "";
	var aprcnt = 0;
	var docnt = 0;
	
	if(!!data && data.length > 0){
		for(var idx in data){
			aprcnt = data[idx].aprcnt == null ? 0 : data[idx].aprcnt;
			docnt = data[idx].docnt == null ? 0 : data[idx].docnt;;
		}
	}
	$(".fixed-lib-cnt").css("display","block");
	$(".fixed-lib-cnt").append('<a onclick="fixedMoveMainUrl(this);" data-url="' + openUrl + '" data-target="aprv"><span><em>' + docnt + '/' + aprcnt + '</em> 건</span></a>');
	
	if(!_G_IS_MOBILE) {
		$(".fixed-mail-cnt").css("float","left");
		$(".fixed-mail-cnt").css("margin-left","-34%");
		$(".fixed-mail-cnt").css("width","112px");
		$(".fixed-lib-cnt").css("margin-top","0px");
		$(".fixed-lib-cnt").css("float","left");
		$(".fixed-lib-cnt").css("margin-left","2%");
		$(".fixed-lib-cnt").css("width","128px");
		$("#mailTxt").text(" ");
	}
}

function fixedComLibCnt(role, libLoanCnt, libOverdueCnt){
	var loanCnt = 0;
	var overdueCnt = 0;
	var linkUrl = "https://gw_dev.ac.kr/exsignon/sso/sso_index.jsp";
	
	if(!!libLoanCnt) {
		loanCnt = libLoanCnt;
	}
	
	if(!!libOverdueCnt){
		overdueCnt = libOverdueCnt;
	}
	
	$(".fixed-lib-cnt").append('<a onclick="fixedMoveMainUrl(this);" data-url="' + linkUrl + '" data-target="lib"><span><em>' + loanCnt + '/' + overdueCnt +'</em> 건</span></a>');
}

function fixedComCounselingCnt(role, counselingCnt){
	var cnt = 0;
	var linkUrl = "https://lets.ut.ac.kr/lms/front/counsel/mystatus/doMainView.dunet?mnid=201912694799";
	if(!!counselingCnt){
		cnt = counselingCnt;
	}
	
	$(".fixed-counseling-cnt").append('<a onclick="fixedMoveMainUrl(this);" data-url="' + linkUrl + '" data-target="counseling"><span><em>' + cnt +'</em> 건</span></a>');
}

function fixedComSchoolSchList(currDate){ 
	var schList;
	var prevDate;	 
	var currDate;	
	var nextDate;
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedCom.eps",
		data 		: {"type" : "sch", "currDate" : currDate},
		dataType 	: "json",
		async 		: true,
		success 	: function(data){
			$("li.lecture_area .bx-wrapper").remove();
			$("li.lecture_area .lecture_box").append('<div class="lecture_cont"></div>');
			schList = data.SchoolSchList;
			prevDate = data.prevDate;
			currDate = data.currDate;
			nextDate = data.nextDate;

			$("li.lecture_area .ico_pre_date").attr("data-date", prevDate);
			$("li.lecture_area .ico_next_date").attr("data-date", nextDate);
			
			if(!!currDate){
				prevDate = prevDate.substring(0, 4) + "." + prevDate.substring(4, 6);
				currDate = currDate.substring(0, 4) + "." + currDate.substring(4, 6);
				nextDate = nextDate.substring(0, 4) + "." + nextDate.substring(4, 6);
			}
			
			// 날짜(yyyymm)
			$("li.lecture_area .lecture_day").html(currDate);
			$("li.lecture_area div.lecture_pop_wrap div.pop_top h2 span.tit").text("학사일정 " + currDate.substr(currDate.length-2, 2) + "월");
			
			// 초기화
			$("li.lecture_area .lecture_box .lecture_cont").html(" ");			
			$("li.lecture_area .lecture_circle").html(" ");
			
			var htmlStr = '';
			var idx_list = 0;
			var idx_page = 0;
			
			if(schList.length < 1){
				htmlStr += "<dl style=\"text-align:center;\"><span>등록된 데이터가 없습니다.</span></dl>";
			}
			
			while(!$.isEmptyObject(schList)){
				var list = schList.shift();
				var st_dt = list.st_dt.substr(5);//.substring(5, 10);
				var ed_dt = list.ed_dt.substr(5);//.substring(5, 10);
				var title = list.sch_title;
				var past_yn = list.past_yn;
				var menu_url = list.menu_url;
				
				if(idx_list == 0){
					// 페이징 버튼
					$("li.lecture_area .lecture_circle").append('<li class="bx-pager-item"><a class="bx-pager-link" data-slide-index="' + idx_page + '"></a></li>');
					idx_page++;
					
					htmlStr += '<div class="lecture_page">';
				}
				
				if(past_yn == "N"){
					if(st_dt==ed_dt){//시작날짜와 종료날짜 같으면 하나만 보이게 처리(20240411)
						htmlStr += '<dl class="lecture_list"><dt><a style="cursor:auto" class="on" title="' + title + '"><span>[' + st_dt + ']</span> ' + title + '</a></dt></dl>';
					}else{
						htmlStr += '<dl class="lecture_list"><dt><a style="cursor:auto" class="on" title="' + title + '"><span>[' + st_dt + '~' + ed_dt + ']</span> ' + title + '</a></dt></dl>';
					}
				} else {
					if(st_dt==ed_dt){
						htmlStr += '<dl class="lecture_list"><dt><a style="cursor:auto" title="' + title + '"><span>[' + st_dt + ']</span> ' + title + '</a></dt></dl>';
					}else{
						htmlStr += '<dl class="lecture_list"><dt><a style="cursor:auto" title="' + title + '"><span>[' + st_dt + '~' + ed_dt + ']</span> ' + title + '</a></dt></dl>';
					}
				}
				
				if(idx_list == 4){
					htmlStr += '</div>';
					idx_list = -1;
				}
				
				idx_list++;
			}
			
			$("li.lecture_area .lecture_box .lecture_cont").html(htmlStr);
			$("li.lecture_area .lecture_pop_wrap .pop_middle_sub").html(htmlStr);
			$("li.lecture_area .lecture_circle").css("top", "23px");
		}, 
		error 		: function (error) {
		},
		complete	: function(){
			var lectureWidth = $(".lecture_area").width() - 20;
			
			// bxSlider start
			_G_FIXED_SCH_SLIDE = $("li.lecture_area .lecture_box .lecture_cont").bxSlider({
				  auto: true						// 자동 롤링
				, autoHover: true					// 마우스 오버시 정지
				, pager: true						// 하단 페이지 버튼
				, pagerCustom: '.lecture_circle' 	// 페이지와 버튼 연계
				, controls: false  					// prev, next 버튼
				, autoControls: false				// 재생, 정지 버튼
				, speed: 500						// 슬라이드 쇼 속도
				, pause: 3000						// 슬라이드 정지 시간
				, minSlides: 1						// 최소 슬라이드 수
				, maxSlides: 5						// 최대 슬라이드 수
				, slideWidth: lectureWidth			// 슬라이드 너비
				, slideMargin: 20					// 슬라이드간 margin
				, moveSlides: 1 					// 이동할 페이지 수
				, touchEnabled  : (navigator.maxTouchPoints > 0)		// 클릭 가능
			});
			
			// 페이지버튼, 플러스버튼 show, hide
			if($("li.lecture_area .lecture_box .lecture_page").length < 4){
				$(".lecture_circle, .lecture_plus").hide();
				$("lecture_page bx-clone").hide();
			} else {
				$(".lecture_circle, .lecture_plus").show();
			}
			
		}
	});
}

function fixedComScriptSchoolSchList(){
	// 날짜 prev, next 버튼
	$("li.lecture_area .ico_pre_date, li.lecture_area .ico_next_date").on("click", function(){
		_G_FIXED_SCH_SLIDE.stopAuto();
		
		var date = $(this).attr("data-date");
		if(!!date){
			date = String(date).replace(".", "");
		}
		
		fixedComSchoolSchList(date);
	});
	
	// 학사일정 h2 마우스 오버시 롤링 중지
	$("li.lecture_area h2").mouseenter(function(){
		_G_FIXED_SCH_SLIDE.stopAuto();
	}).mouseleave(function(){
		_G_FIXED_SCH_SLIDE.startAuto();
	});
	
	
	// 학사일정 + 버튼
	$("li.lecture_area .lecture_plus").on("click", function(){
		_G_FIXED_SCH_SLIDE.stopAuto();
		$("li.lecture_area .lecture_pop_wrap").show();
		
		_G_FIXED_SCH_SLIDE_H = 0;
		$(".pop_middle_sub .lecture_page").each(function(){
			_G_FIXED_SCH_SLIDE_H += $(this).height();
		});
		
		if(_G_IS_MOBILE == false){ // PC
			$("li.lecture_area").css({"position" : "absolute", "z-index" : "998", "right" : "0px"});
		}
		
		$("li.lecture_area .pop_middle").height(_G_FIXED_SCH_SLIDE_H);
		//$("li.lecture_area .lecture_page").css({"float":"left", "list-style":"none", "position":"relative", "width":"354px", "margin-right":"20px"});
		
		$("li.lecture_area").stop().animate({"height" : (_G_FIXED_SCH_SLIDE_H + 60) + "px"});
		
		_G_FIXED_SCH_DEFAULT_H = $("li.lecture_area").outerHeight(true);
	});
	
	// 학사일정 X 버튼
	$("li.lecture_area .btn_close_pop").on("click", function(){
		_G_FIXED_SCH_SLIDE.startAuto();
		
		$("li.lecture_area").stop().animate({"height":_G_FIXED_SCH_DEFAULT_H + "px"}, function(){
			$("li.lecture_area").removeAttr("style");
			$("li.lecture_area .pop_middle").removeAttr("style");
		}, function(){
			$("li.lecture_area .lecture_pop_wrap").hide();
		});
	});
}

//function fixedComSchoolSchList(currDate){ 
//	var schList;
//	var prevDate;	 
//	var currDate;	
//	var nextDate;
//	
//	$.ajax({
//		type 		:"post",
//		url 		: "/gc/fixed/FixedCom.eps",
//		data 		: {"type" : "sch", "currDate" : currDate},
//		dataType 	: "json",
//		async 		: true,
//		success 	: function(data){
//			$("li.lecture_area .bx-wrapper").remove();
//			$("li.lecture_area .lecture_box").append('<div class="lecture_cont"></div>');
//			schList = data.SchoolSchList;
//			prevDate = data.prevDate;
//			currDate = data.currDate;
//			nextDate = data.nextDate;
//
//			$("li.lecture_area .ico_pre_date").attr("data-date", prevDate);
//			$("li.lecture_area .ico_next_date").attr("data-date", nextDate);
//			
//			if(!!currDate){
//				prevDate = prevDate.substring(0, 4) + "." + prevDate.substring(4, 6);
//				currDate = currDate.substring(0, 4) + "." + currDate.substring(4, 6);
//				nextDate = nextDate.substring(0, 4) + "." + nextDate.substring(4, 6);
//			}
//			
//			// 날짜(yyyymm)
//			$("li.lecture_area .lecture_day").html(currDate);
//			$("li.lecture_area div.lecture_pop_wrap div.pop_top h2 span.tit").text("학사일정 " + currDate.substr(currDate.length-2, 2) + "월");
//			
//			// 초기화
//			$("li.lecture_area .lecture_box .lecture_cont").html(" ");			
//			$("li.lecture_area .lecture_circle").html(" ");
//			
//			var htmlStr = '';
//			var idx_list = 0;
//			var idx_page = 0;
//			
//			if(schList.length < 1){
//				htmlStr += '등록된 데이터가 없습니다.';
//			}
//			
//			while(!$.isEmptyObject(schList)){
//				var list = schList.shift();
//				var st_dt = list.st_dt;//.substring(5, 10);
//				var ed_dt = list.ed_dt;//.substring(5, 10);
//				var title = list.sch_title;
//				var past_yn = list.past_yn;
//				var menu_url = list.menu_url;
//				
//				if(idx_list == 0){
//					// 페이징 버튼
//					$("li.lecture_area .lecture_circle").append('<li class="bx-pager-item"><a class="bx-pager-link" data-slide-index="' + idx_page + '">'+idx_page+'</a></li>');
//					idx_page++;
//					
//					htmlStr += '<div class="lecture_page">';
//				}
//				
//				if(past_yn == "N"){
//					htmlStr += '<dl class="lecture_list"><dt><a class="on" title="' + title + '"><span>[' + st_dt + '~' + ed_dt + ']</span> ' + title + '</a></dt></dl>';
//				} else {
//					htmlStr += '<dl class="lecture_list"><dt><a title="' + title + '"><span>[' + st_dt + '~' + ed_dt + ']</span> ' + title + '</a></dt></dl>';
//				}
//				
//				if(idx_list == 4){
//					htmlStr += '</div>';
//					idx_list = -1;
//				}
//				
//				idx_list++;
//			}
//			
//			$("li.lecture_area .lecture_box .lecture_cont").html(htmlStr);
//			$("li.lecture_area .lecture_pop_wrap .pop_middle_sub").html(htmlStr);
//		}, 
//		error 		: function (error) {
//		},
//		complete	: function(){
//			var lectureWidth = $(".lecture_area").width() - 20;
//			
//			// bxSlider start
//			_G_FIXED_SCH_SLIDE = $("li.lecture_area .lecture_box .lecture_cont").bxSlider({
//				  auto: true						// 자동 롤링
//				, autoHover: true					// 마우스 오버시 정지
//				, pager: true						// 하단 페이지 버튼
//				, pagerCustom: '.lecture_circle' 	// 페이지와 버튼 연계
//				, controls: false  					// prev, next 버튼
//				, autoControls: false				// 재생, 정지 버튼
//				, speed: 500						// 슬라이드 쇼 속도
//				, pause: 3000						// 슬라이드 정지 시간
//				, minSlides: 1						// 최소 슬라이드 수
//				, maxSlides: 5						// 최대 슬라이드 수
//				, slideWidth: lectureWidth			// 슬라이드 너비
//				, slideMargin: 20					// 슬라이드간 margin
//				, moveSlides: 1 					// 이동할 페이지 수
//			});
//			
//			// 페이지버튼, 플러스버튼 show, hide
//			if($("li.lecture_area .lecture_box .lecture_page").length < 4){
//				$(".lecture_circle, .lecture_plus").hide();
//			} else {
//				$(".lecture_circle, .lecture_plus").show();
//			}
//			
//		}
//	});
//}
//
//function fixedComScriptSchoolSchList(){
//	// 날짜 prev, next 버튼
//	$("li.lecture_area .ico_pre_date, li.lecture_area .ico_next_date").on("click", function(){
//		_G_FIXED_SCH_SLIDE.stopAuto();
//		
//		var date = $(this).attr("data-date");
//		if(!!date){
//			date = String(date).replace(".", "");
//		}
//		
//		fixedComSchoolSchList(date);
//	});
//	
//	// 학사일정 h2 마우스 오버시 롤링 중지
//	$("li.lecture_area h2").mouseenter(function(){
//		_G_FIXED_SCH_SLIDE.stopAuto();
//	}).mouseleave(function(){
//		_G_FIXED_SCH_SLIDE.startAuto();
//	});
//	
//	
//	// 학사일정 + 버튼
//	$("li.lecture_area .lecture_plus").on("click", function(){
//		_G_FIXED_SCH_SLIDE.stopAuto();
//		$("li.lecture_area .lecture_pop_wrap").show();
//		
//		_G_FIXED_SCH_SLIDE_H = 0;
//		$(".pop_middle_sub .lecture_page").each(function(){
//			_G_FIXED_SCH_SLIDE_H += $(this).height();
//		});
//		
//		if(_G_IS_MOBILE == false){ // PC
//			$("li.lecture_area").css({"position" : "absolute", "z-index" : "1001", "right" : "0px"});
//		}
//		
//		$("li.lecture_area .pop_middle").height(_G_FIXED_SCH_SLIDE_H);
//		//$("li.lecture_area .lecture_page").css({"float":"left", "list-style":"none", "position":"relative", "width":"354px", "margin-right":"20px"});
//		
//		$("li.lecture_area").stop().animate({"height" : (_G_FIXED_SCH_SLIDE_H + 60) + "px"});
//		
//		_G_FIXED_SCH_DEFAULT_H = $("li.lecture_area").outerHeight(true);
//	});
//	
//	// 학사일정 X 버튼
//	$("li.lecture_area .btn_close_pop").on("click", function(){
//		_G_FIXED_SCH_SLIDE.startAuto();
//		
//		$("li.lecture_area").stop().animate({"height":_G_FIXED_SCH_DEFAULT_H + "px"}, function(){
//			$("li.lecture_area").removeAttr("style");
//			$("li.lecture_area .pop_middle").removeAttr("style");
//		}, function(){
//			$("li.lecture_area .lecture_pop_wrap").hide();
//		});
//	});
//}

function fixedComBanner(bannerList){
	var list = bannerList;
	
	if(list.length > 0) {
		var htmlStr = '';
		for(var idx in list){
			var bl = list[idx];
			htmlStr += '<li title="' + bl.icon_name + '">';
			if(!!bl.url == true){
				htmlStr += '<a onclick="clickPopup(this)';
				htmlStr += '"data-url="' + bl.link_url + '" data-target="' + bl.window_target + '">';
			} else {
				htmlStr += '<a>';
			}
			htmlStr += '<img src="' + bl.image_path + '"';
			htmlStr += ' alt="' + bl.icon_name + '">';
			htmlStr += '</a></li>';
		}
		
		$(".banner-area .ba-content").append(htmlStr);
		
		fixedComScriptBanner();
	}
}

function fixedComScriptBanner() {
	 $(".banner-area .ba-content").before('<p id="bnPaging">').cycle({
		pager : '#bnPaging',
		fx : 'scrollHorz',
		speed : '1800',
		timeout : '3200'
	}); 
	
	 $(".banner-area .btn .ico_bnr_stop").click(function() {
		$(".banner-area .ba-content").cycle('pause');
		$(".banner-area .btn .ico_bnr_play").removeClass("blind");
		$(".banner-area .btn .ico_bnr_stop").addClass("blind");
	});

	$(".banner-area .btn .ico_bnr_play").click(function() {
		$(".banner-area .ba-content").cycle('resume');
		$(".banner-area .btn .ico_bnr_stop").removeClass("blind");
		$(".banner-area .btn .ico_bnr_play").addClass("blind");
	}); 
}



/********************************************************************
 * 고정영역 : 학생
 * fixedStud()						고정영역(통합)
 ********************************************************************/
function fixedStud(role){
	var fixedItems = ["score", "core"];
	var itemIdx = 0;
	var params = "";
	
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedStud.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){
			
			// 학점취득현황(기준/취득/수강학점_교양/전공/일반/교직/기타), 학점취득현황(이수학점, 평점평균)
			fixedDrawScoreStatus(data.studEsuScore, data.studSugangScore, data.studChiDeukScore);
		},
		error 		: function (error) {
		}
	});
}

/********************************************************************
 * 고정영역 : 대학원생
 * fixedGrad()						고정영역(통합)
 ********************************************************************/
function fixedGrad(role, fixedNotiYn){
	var fixedItems = ["pointer"];
	var itemIdx = 0;
	var params = "";
	
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedGrad.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){

			// 3대지표
			$('.chart_box').hide();
			$('.chart_box02').show()
			$('.fixed_research_box').show();
			if(role == "EMP"){
				// 일반 직원
				$('.fixed-lib-cnt').hide();
				$('.fixed-vac-cnt').hide();
			}
			fixedDrawPointer(data.pointer, role);
		},
		error 		: function (error) {
		}
	});
}


/********************************************************************
 * 고정영역 : 교원
 * fixedProf()		고정영역(통합)
 ********************************************************************/
function fixedProf(role, fixedNotiYn){
//	var fixedItems = ["timetable"];
	var fixedItems = ["research"];
	var itemIdx = 0;
	var params = "";
	
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedProf.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){

			// 금일강의시간표
//			fixedDrawTimeTable(data.timetable);
			// 연구 실적
			fixedDrawResearchChart(data.research);
		},
		error 		: function (error) {
		}
	});
}


/********************************************************************
 * 고정영역 : 교원
 * fixedProf() 취업 통계
 * jqplot hide 때문에 나눠서 확인
 ********************************************************************/
function fixedProfEmploy(role, fixedNotiYn){
	var fixedItems = ["employment"];
	var itemIdx = 0;
	var params = "";
	
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedProf.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){
			
			// 실시간 취업 통계 신호등
			fixedEmploymentColor(data.employment);
			// 실시간 취업 통계
			fixedEmploymentChart(data.employment);
		},
		error 		: function (error) {
		}
	});
}

/********************************************************************
 * 고정영역 : 직원
 * fixedEmp()		고정영역(통합)
 ********************************************************************/
function fixedEmp(role){
	var fixedItems = ["eduesu","vaccnt"];
	var itemIdx = 0;
	var params = "";
	
	$("#fixedForm").html("");
	while(!$.isEmptyObject(fixedItems)){
		var item = fixedItems.shift();
		$("<input>").attr({
			type : "hidden",
			name : "type",
			value : item
		}).appendTo("#fixedForm");
	}
	
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/FixedEmp.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){
			console.log(data);
			if(data.eduesu == null || data.eduesu.length == 0){
				// 행정보조는 이수교육 차트가 필요 없음 : 3대지표
				fixedGrad("EMP_SUB");
				console.log(data.vacCnt);
				fixedEmpVacCnt(data.vacCnt);
			} else {
				console.log(data.vacCnt);
				// 일반 직원
				fixedDrawEduEsu(data.eduesu);		// 교육이수
				fixedEmpVacCnt(data.vacCnt);		//휴가 일수
			}
		},
		error 		: function (error) {
		}
	});
}


/********************************************************************
 * 공통함수
 * getLocale()					다국어 처리
 * getCookie()					쿠키 가져오기
 * setCookie()					쿠키 만들기
 * portletWidowResize()			포틀릿 리사이즈
 * fixedActiveCycleNoti()		알리미 리스트 사이클
 * fixedNotifierContent()		알리미 리스트 HTML 만들기
 * fixedClickBoardNotifier()	알리미의 포털 게시글 클릭 시 이동
 * fixedClickMsg()				쪽지함 메시지 클릭
 * fixedDrawPointer()			3대지표 차트 그리기
 * fixedMoveMainUrl()			고정영역 링크 클릭
 * fixedDrawScoreStatus()		학점취득현황 차트 그리기
 ********************************************************************/
function getLocale(){
	_G_LOCALE = getCookie("default_locale");
}

function getCookie(cname) {
	var name = cname + "=";
	var ca = document.cookie.split(';');
	
	for(var i = 0; i < ca.length; i++) {
		var c = ca[i];
	      
		if(c == null || c.length == 0) {
			continue;
		}
	      
		c = c.replace(/^\s+|\s+$/gm,'');
	  
		if(c.indexOf(name) == 0) {
			return c.substring(name.length, c.length);
		}
	}
	return "";
}
    
function setCookie(cname, cvalue, exdays) {
	var d = new Date();
	d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
	var expires = "expires=" + d.toGMTString();
	document.cookie = (cname + "=" + cvalue + "; path=/; " + expires);
}

function portletWidowResize(){
	$(".grid-stack").children(".grid-stack-item").each(function(){
		var portletId = $(this).find(".resize-hidden").attr("id");
		if(!!portletId == true){
			_G_PORTLET_RESIZE_ARR.push(portletId);        
		}
	});
		
	$('.grid-stack').on('change', function(e) {
		var portletName = "";
		
		$('.grid-stack').children().each(function() {
			if($(this).hasClass("ui-resizable-autohide") == false) {
				portletName = $(this).find(".resize-hidden").attr("id");
			}
		});
	    
		if(!!portletName == true){
			var function_name;
		    var func;
		    
		    function_name = portletName + "resize";
		    func = eval(function_name);
		    
		    if(typeof func == 'function'){
		    	func();
		    }
		}
	});
	
	$(window).on("resize",function(){
	    var function_name;
	    var func;
	    
	    for(var i = 0; i < _G_PORTLET_RESIZE_ARR.length; i++){
	    	if(!!_G_PORTLET_RESIZE_ARR[i] == true){
	    		function_name = _G_PORTLET_RESIZE_ARR[i] + "resize";
	    		func = eval(function_name);
	    		if(typeof func == "function"){
	    			func();
    			}
    		}
	    }
	});
}

function fixedActiveCycleNoti(){
	var notiWrap = $(".notice_box .notice_wrap");
	var notiPlay = $(".notice_box .ico_play");
	var notiStop = $(".notice_box .ico_stop");
		
	if(notiWrap.children().size() > 1){
		notiStop.removeClass("blind");
	} else {
		notiPlay.addClass("blind");
		notiStop.addClass("blind");
	}
		
	notiWrap.cycle({
		fx 			: "scrollUp" 	// 효과 : 스크롤 세로
	  , speed 		: "1000"     	// 속도
	  , timeout 	: "1000"		// 텀
	  , fit 		: 1
	  , width 		: "288px"
	  , pause		: 1				// 마우스 오버시 멈춤
	  //, rev 		: true       	// 반대방향 : 아래에서 위로
	});
		
	notiPlay.click(function(){
		notiWrap.cycle("resume");
		notiStop.removeClass("blind");
		notiPlay.addClass("blind");
	});
		
	notiStop.click(function(){
		notiWrap.cycle("pause");
		notiPlay.removeClass("blind");
		notiStop.addClass("blind");
	});
	
	var isMobile = /iPhone|iPad|iPod|Android|Mac|PPC/i.test(window.navigator.userAgent)
	if(isMobile){
		$(".notice_box .notice_wrap").css({"width":"265px"});
		$(".notice_box .notice_wrap li").css({"width":"265px"});
	} else {
		$(".notice_box .notice_wrap").css({"width":"288px"});
		$(".notice_box .notice_wrap li").css({"width":"288px"});
	}
}

function fixedNotifierContent(role, div, list){
	if(!!list == false){
		return false;
	}
	
	var str = "";
	
	if(Object.keys(list).length > 0 ) {
		for(var i = 0; i < list.length; i++){
			var nl = list[i];
			if(div == "boardList"){
				var bid = nl.board_id;
				var pid = nl.post_seq;
				var subject = nl.subject;
				var title = nl.title;
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a onclick="javscript:fixedClickBoardNotifier(this);" data-post-bid="' + bid + '" data-post-pid="' + pid + '"><span>' + subject + ' </span>' + title + '</a></li>';
			} else if(div == "classList") {
				var msg = nl.msg;
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a style="cursor:text;" title="'+ msg +'"><span>휴/보강</span> ' + msg + '</a></li>';
			} else if(div == "calendarList") {
				var name = nl.name;
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a onclick="fixedMoveMainUrl(this);" data-url="/gc/common/CloudMail.eps?target=gmail" data-target="mail" title="' + name + ' ' + nl.start_string.substr(11,5)+ ' ~ ' + nl.end_string.substr(11,5) + '"><span>오늘의일정</span> ' + name + ' ' + nl.start_string.substr(11,5)+ ' ~ ' + nl.end_string.substr(11,5) + '</a></li>';
			} else if(div == "jungboList") {
				var text_title = nl.text_title;
				var data_url = nl.data_url
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a onclick="javscript:fixedClickBoardNotifier(this);" data-url="'+ data_url +'" title="'+ text_title +'"><span>정보광장</span> ' + text_title +  '</a></li>';
			} else if(div == "bogangList") {
				var sbj_nm = nl.sbj_nm;
				var sklc_lttm_nm 	 = nl.sklc_lttm_nm;
				var room_nm 	 = nl.room_nm;
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a style="cursor:text;" title="' + sbj_nm + ' (' + sklc_lttm_nm+ ') ' + room_nm + '"><span>보강</span> ' + sbj_nm + ' (' + sklc_lttm_nm+ ') ' + room_nm + '</a></li>';
			} else if(div == "hugangList") {
				var sbj_nm = nl.sbj_nm;
				var splc_lttm_nm 	 = nl.splc_lttm_nm;
				var room_nm 	 = nl.room_nm;
				
				str += '<li style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">';
				str += '<a style="cursor:text;" title="' + sbj_nm + ' (' + splc_lttm_nm+ ') ' + room_nm + '"><span>휴강</span> ' + sbj_nm + ' (' + splc_lttm_nm+ ') ' + room_nm + '</a></li>';
			}
		}
	} else {
		if(div == "classList") {
			str += '<li><a style="cursor:text;">예정된 휴/보강이 없습니다.</a></li>';
		} else if(div == "boardList"){
			str += '<li><a style="cursor:text;">최근 등록된 공지사항이 없습니다.</a></li>';
		} else if(div == "calendarList"){
			str += '<li><a style="cursor:text;">오늘의 일정이 없습니다.</a></li>';
		} else if(div == "jungboList"){
			str += '<li><a style="cursor:text;">최근 등록된 정보광장 알림이 없습니다.</a></li>';
		} else if(div == "bogangList"){
			str += '<li><a style="cursor:text;">오늘의 보강이 없습니다.</a></li>';
		} else if(div == "hugangList"){
			str += '<li><a style="cursor:text;">오늘의 휴강이 없습니다.</a></li>';
		} 
		
	}
	
	$(".notice_box .notice_wrap").append(str);
}

function fixedClickBoardNotifier(obj) {
	var bid = $(obj).attr("data-post-bid");
	var pid = $(obj).attr("data-post-pid");
	var url = $(obj).attr("data-url");
	var target = "";
	var option = "";
	var openUrl = "";
	
	if(url == null) {
		openUrl = "/svc/com/quick/path?t=board&mk=B&mn=00&bid=" +  + "&pid="+ pid + "&ls=20&ln=1&dm=r&uri=bulletin";
	} else {
		openUrl = url;
	}
	
//	location.href = url;
	window.open(openUrl, target, option);
}

function fixedClickMsg(msgId){
//	location.href = "/svc/com/quick/path?t=my&mk=B&mn=00&smk=B&smn=05&uri=msg";
	var target = "";
	var option = "";
	var openUrl = "/svc/com/quick/path?t=my&mk=B&mn=00&smk=B&smn=05&uri=msg";
//	location.href = url;
	window.open(url, target, option);
}

function fixedDrawPointer(pointer, role){
	var univ_newst_rcrt_ymd = "";
	var univ_newst_rcrt_idx = 0;
	var univ_onsch_rcrt_ymd = "";
	var univ_onsch_rcrt_idx = 0;
	var univ_grdtst_emply_ymd = "";
	var univ_grdtst_emply_idx = 0;
	
	for(var idx in pointer){
		univ_newst_rcrt_ymd = pointer[idx].univ_newst_rcrt_ymd; 
		univ_newst_rcrt_idx = Number(pointer[idx].univ_newst_rcrt_idx);
		univ_onsch_rcrt_ymd = pointer[idx].univ_onsch_rcrt_ymd;
		univ_onsch_rcrt_idx = Number(pointer[idx].univ_onsch_rcrt_idx);
		univ_grdtst_emply_ymd = pointer[idx].univ_grdtst_emply_ymd;
		univ_grdtst_emply_idx = Number(pointer[idx].univ_grdtst_emply_idx);
	}
	
	var line = [univ_newst_rcrt_idx, univ_onsch_rcrt_idx, univ_grdtst_emply_idx];
	var ticks = "";
	if(role == "EMP_SUB"){
		ticks = ['신입생(' + univ_newst_rcrt_ymd + ')', '재학생(' + univ_onsch_rcrt_ymd + ')', '졸업생(' + univ_grdtst_emply_ymd + ')'];
		if(!_G_IS_MOBILE){
			$(".chart_box02").css("width", "55%");
		}
	} else {
		ticks = ['신입생 충원율(' + univ_newst_rcrt_ymd + ')', '재학생 충원율(' + univ_onsch_rcrt_ymd + ')', '졸업생 취업률(' + univ_grdtst_emply_ymd + ')'];
	}
	
	var colors = ['#edc365', '#37bf91', '#f25f5e'];
//	var colors = ['#edc365', '#37bf91', '#f25f5e', 'ebb53c', '#22af7f', '#f14a49'];
    
	var yaxisMax = Math.round(Math.max.apply(null, line)) + 10;
	
	$(".chart_box02 .chart-wrap").jqplot([line], {
		seriesDefaults : {
			renderer : jQuery.jqplot.BarRenderer,
			rendererOptions : {
				varyBarColor : true,
				highlightMouseDown : true,
				barWidth : 20,
				animation :{
					speed : 700
				}
			},
			pointLabels : { 
				show : true,
				ypadding : 1,
				formatString : "%s"
			}
		}, 
		grid : {
			drawBorder : false,
			background : '#ffffff',
			shadow : false
		}, 
    	animate : true, 
    	seriesColors : colors, 
    	axes : {
    		xaxis : {
    			renderer : jQuery.jqplot.CategoryAxisRenderer, 
    			ticks : ticks, 
    			label : true,
    			tickOptions : {
    				showMark : true,
    				fontSize : "10px"
    			},
    			drawMajorGridlines : false
    		}, 
    		yaxis : {
    			min : 0,
//    			max : yaxisMax,
    			tickInterval : 40,
//    			label : "(%)"
    		}
    	}
	});
    
	for(var i = 0; i < colors.length; i++){
		$(".jqplot-point-" + i).css("color", colors[i]);
	}
	
	$(".jqplot-series-canvas").append($(".jqplot-series-canvas").html());
	
	// 오페라에서 % 사이즈가 큼
	$(".chart_box02 .jqplot-yaxis-label").css({"font-size":"10pt"})
}

function fixedMoveMainUrl(obj){
	var url = $(obj).data("url");
	var target = $(obj).data("target");
	var option = "";
	
	window.open(url, target, option);
}




function fixedDrawScoreStatus(studEsuScore, studSugangScore, studChiDeukScore){
	// 그래프, 표 탭
	$(".chart_box .tab a").click(function(){
		var tabType = $(this).data("type");
		$(this).parent(".tab").children("a").children("i").removeClass("on");
		$(this).children("i").addClass("on");
		
		$(".chart_box .flow").addClass("blind");
		$(".chart_box .flow[data-type=" + tabType + "]").removeClass("blind");
		
		$(".chart_box ul li").addClass("blind");
		$(".chart_box ul li[data-type=" + tabType + "]").removeClass("blind");
	});
	   
	
	var esu_jol_credit             = "-"; // 이수졸업학점     
	var esu_cul1_credit            = "-"; // 이수 교양선택1
 	var esu_cul2_credit            = "-"; // 이수 교양선택2
	var esu_cul3_credit            = "-"; // 이수 교양선택3
	var esu_cul4_credit            = "-"; // 이수 교양선택4
	var esu_cul5_credit            = "-"; // 이수 교양선택5
	var esu_cul6_credit            = "-"; // 이수 교양선택6
	var sugang_jol_credit          = "-"; // 총수강취득
	var sugang_cul1_credit         = "-"; // 수강 교양선택1
	var sugang_cul2_credit         = "-"; // 수강 교양선택2
	var sugang_cul3_credit         = "-"; // 수강 교양선택3
	var sugang_cul4_credit         = "-"; // 수강 교양선택4
	var sugang_cul5_credit         = "-"; // 수강 교양선택5
	var sugang_cul6_credit         = "-"; // 수강 교양선택6
	var chideuk_jol_credit         = "-"; // 총취득학점   
	var chideuk_cul1_credit        = "-"; // 취득 교양선택1
	var chideuk_cul2_credit        = "-"; // 취득 교양선택2
	var chideuk_cul3_credit        = "-"; // 취득 교양선택3
	var chideuk_cul4_credit        = "-"; // 취득 교양선택4
	var chideuk_cul5_credit        = "-"; // 취득 교양선택5
	var chideuk_cul6_credit        = "-"; // 취득 교양선택6
	var esu_culess_credit          = "-"; // 이수 교필학점
	var esu_majbas_credit          = "-"; // 이수 전필학점
	var esu_majsel_credit          = "-"; // 이수 전공선택학점
	var esu_culbranch_credit       = "-"; // 이수 교양계열
	var sugang_culess_credit       = "-"; // 수강 교필학점
	var sugang_majbas_credit       = "-"; // 수강 전필학점
	var sugang_majsel_credit       = "-"; // 수강 전공선택학점
	var sugang_culbranch_credit    = "-"; // 수강 교양계열
	var chideuk_culess_credit      = "-"; // 취득 교필학점
	var chideuk_majbas_credit      = "-"; // 취득 전필학점
	var chideuk_majsel_credit      = "-"; // 취득 전공선택학점
	var chideuk_culbranch_credit   = "-"; // 취득 교양계열
	var chong_chideuk              = "-"; // 총 취득
	var chong_sugang               = "-"; // 총 수강
	var esu_cul_credit             = "-";
	var chideuk_cul_credit         = "-";
	var sugang_cul_credit          = "-";
	var sum_credit ="";
	var org_sum_tot_credit ="";
	var org_sum_avg_mark ="";
	var jol_yn ="";
	
	if(!!studEsuScore){
		esu_jol_credit             = Number(studEsuScore.jol_credit);// 이수졸업학점     
		esu_cul1_credit            = Number(studEsuScore.cul1_credit); // 이수 교양선택1
	 	esu_cul2_credit            = Number(studEsuScore.cul2_credit); // 이수 교양선택2
		esu_cul3_credit            = Number(studEsuScore.cul3_credit); // 이수 교양선택3
		esu_cul4_credit            = Number(studEsuScore.cul4_credit); // 이수 교양선택4
		esu_cul5_credit            = Number(studEsuScore.cul5_credit); // 이수 교양선택5
		esu_cul6_credit            = Number(studEsuScore.cul6_credit); // 이수 교양선택6
		esu_culess_credit          = Number(studEsuScore.culess_credit); // 이수 교필학점
		esu_majbas_credit          = Number(studEsuScore.majbas_credit); // 이수 전필학점
		esu_majsel_credit          = Number(studEsuScore.majsel_credit); // 이수 전공선택학점
		esu_culbranch_credit       = Number(studEsuScore.culbranch_credit); // 이수 교양계열
		esu_cul_credit             = esu_cul1_credit + esu_cul2_credit  + esu_cul3_credit + esu_cul4_credit + esu_cul5_credit + esu_cul6_credit;
	} 
	else {
		esu_cul1_credit            = 0; // 이수 교양선택1
	 	esu_cul2_credit            = 0; // 이수 교양선택2
		esu_cul3_credit            = 0; // 이수 교양선택3
		esu_cul4_credit            = 0; // 이수 교양선택4
		esu_cul5_credit            = 0; // 이수 교양선택5
		esu_cul6_credit            = 0; // 이수 교양선택6
		esu_culess_credit          = 0; // 이수 교필학점
		esu_majbas_credit          = 0; // 이수 전필학점
		esu_majsel_credit          = 0; // 이수 전공선택학점
		esu_culbranch_credit       = 0; // 이수 교양계열
		esu_cul_credit             = esu_cul1_credit + esu_cul2_credit  + esu_cul3_credit + esu_cul4_credit + esu_cul5_credit + esu_cul6_credit;
	}
	
	if(!!studChiDeukScore){
		chideuk_jol_credit             = Number(studChiDeukScore.jol_credit);// 취득졸업학점     
		chideuk_cul1_credit            = Number(studChiDeukScore.cul1_credit); // 취득 교양선택1
		chideuk_cul2_credit            = Number(studChiDeukScore.cul2_credit); // 취득 교양선택2
		chideuk_cul3_credit            = Number(studChiDeukScore.cul3_credit); // 취득 교양선택3
		chideuk_cul4_credit            = Number(studChiDeukScore.cul4_credit); // 취득 교양선택4
		chideuk_cul5_credit            = Number(studChiDeukScore.cul5_credit); // 취득 교양선택5
		chideuk_cul6_credit            = Number(studChiDeukScore.cul6_credit); // 취득 교양선택6
		chideuk_culess_credit          = Number(studChiDeukScore.culess_credit); // 취득 교필학점
		chideuk_majbas_credit          = Number(studChiDeukScore.majbas_credit); // 취득 전필학점
		chideuk_majsel_credit          = Number(studChiDeukScore.majsel_credit); // 취득 전공선택학점
		chideuk_culbranch_credit       = Number(studChiDeukScore.culbranch_credit); // 취득 교양계열
		chideuk_cul_credit             = chideuk_cul1_credit + chideuk_cul2_credit + chideuk_cul3_credit + chideuk_cul4_credit + chideuk_cul5_credit + chideuk_cul6_credit;
		chong_chideuk = chideuk_cul1_credit + chideuk_cul2_credit + chideuk_cul3_credit + chideuk_cul4_credit + chideuk_cul5_credit + chideuk_cul6_credit + chideuk_culess_credit + chideuk_majbas_credit + chideuk_majsel_credit + chideuk_culbranch_credit;  
	} 
	else {
		chideuk_jol_credit             = 0;// 취득졸업학점     
		chideuk_cul1_credit            = 0; // 취득 교양선택1
		chideuk_cul2_credit            = 0; // 취득 교양선택2
		chideuk_cul3_credit            = 0; // 취득 교양선택3
		chideuk_cul4_credit            = 0; // 취득 교양선택4
		chideuk_cul5_credit            = 0; // 취득 교양선택5
		chideuk_cul6_credit            = 0; // 취득 교양선택6
		chideuk_culess_credit          = 0; // 취득 교필학점
		chideuk_majbas_credit          = 0; // 취득 전필학점
		chideuk_majsel_credit          = 0; // 취득 전공선택학점
		chideuk_culbranch_credit       = 0; // 취득 교양계열
		chideuk_cul_credit             = chideuk_cul1_credit + chideuk_cul2_credit + chideuk_cul3_credit + chideuk_cul4_credit + chideuk_cul5_credit + chideuk_cul6_credit;
		chong_chideuk = chideuk_cul1_credit + chideuk_cul2_credit + chideuk_cul3_credit + chideuk_cul4_credit + chideuk_cul5_credit + chideuk_cul6_credit + chideuk_culess_credit + chideuk_majbas_credit + chideuk_majsel_credit + chideuk_culbranch_credit;
	}
	
	if(!!studSugangScore){
		sugang_jol_credit             = Number(studSugangScore.jol_credit);// 수강졸업학점     
		sugang_cul1_credit            = Number(studSugangScore.cul1_credit); // 수강 교양선택1
		sugang_cul2_credit            = Number(studSugangScore.cul2_credit); // 수강 교양선택2
		sugang_cul3_credit            = Number(studSugangScore.cul3_credit); // 수강 교양선택3
		sugang_cul4_credit            = Number(studSugangScore.cul4_credit); // 수강 교양선택4
		sugang_cul5_credit            = Number(studSugangScore.cul5_credit); // 수강 교양선택5
		sugang_cul6_credit            = Number(studSugangScore.cul6_credit); // 수강 교양선택6
		sugang_culess_credit          = Number(studSugangScore.culess_credit); // 수강 교필학점
		sugang_majbas_credit          = Number(studSugangScore.majbas_credit); // 수강 전필학점
		sugang_majsel_credit          = Number(studSugangScore.majsel_credit); // 수강 전공선택학점
		sugang_culbranch_credit       = Number(studSugangScore.culbranch_credit); // 수강 교양계열
		sugang_cul_credit             = sugang_cul1_credit + sugang_cul2_credit + sugang_cul3_credit + sugang_cul4_credit + sugang_cul5_credit + sugang_cul6_credit;
		chong_sugang = sugang_cul1_credit + sugang_cul2_credit + sugang_cul3_credit + sugang_cul4_credit + sugang_cul5_credit + sugang_cul6_credit + sugang_culess_credit + sugang_majbas_credit + sugang_majsel_credit + sugang_culbranch_credit;  
	} 
	else {
		sugang_jol_credit             = 0;// 수강졸업학점     
		sugang_cul1_credit            = 0; // 수강 교양선택1
		sugang_cul2_credit            = 0; // 수강 교양선택2
		sugang_cul3_credit            = 0; // 수강 교양선택3
		sugang_cul4_credit            = 0; // 수강 교양선택4
		sugang_cul5_credit            = 0; // 수강 교양선택5
		sugang_cul6_credit            = 0; // 수강 교양선택6
		sugang_culess_credit          = 0; // 수강 교필학점
		sugang_majbas_credit          = 0; // 수강 전필학점
		sugang_majsel_credit          = 0; // 수강 전공선택학점
		sugang_culbranch_credit       = 0; // 수강 교양계열
		sugang_cul_credit             = sugang_cul1_credit + sugang_cul2_credit + sugang_cul3_credit + sugang_cul4_credit + sugang_cul5_credit + sugang_cul6_credit;
		chong_sugang = sugang_cul1_credit + sugang_cul2_credit + sugang_cul3_credit + sugang_cul4_credit + sugang_cul5_credit + sugang_cul6_credit + sugang_culess_credit + sugang_majbas_credit + sugang_majsel_credit + sugang_culbranch_credit;
	}
	
	
	var out_chideuk  = "취득";
	var out_remain_chideuk  = "미취득";
	var out_sugang 	 = "수강";
	var out_esu  	 = "이수";
	
	var majsel_credit     = "전공선택";
	var majbas_credit     = "전공필수";
	var cul_credit 	      = "교양선택";
	var culess_credit 	  = "교양필수";
	var culbranch_credit  = "교양계열";
	var etc_credit  	  = "기타";
	
	// 그래프 각도
	var _startAngle = -20;
	var angleControl = esu_jol_credit;
	
	if(angleControl >= 140){
		_startAngle = -20;
	} else if(angleControl >= 120){
		_startAngle = -15;
	} else if(angleControl >= 100){
		_startAngle = -10;
	} else if(angleControl >= 80){
		_startAngle = 0;
	} else if(angleControl >= 60){
		_startAngle = 20;
	} else if(angleControl >= 50){
		_startAngle = 20;
	} else if(angleControl >= 40){
		_startAngle = 50;
	} else if(angleControl >= 30){
		_startAngle = 60;
	} else if(angleControl >= 20){
		_startAngle = 140;
	} else if(angleControl >= 0){
		_startAngle = 140;
	}
	
	_dataLabels = " ";
	if(chong_sugang == 0){
		_dataLabels = "<br>";
	}
	
	var dataLabelsYn = true;
	
	if(chong_chideuk + chong_sugang == 0) {
		dataLabelsYn = false;
		var dounut_out = [[out_chideuk, 10], [out_sugang, 10], ["", ""], ["", ""], ["", ""], ["", ""], ["", ""]];
		var dounut_in = [[majsel_credit, 10], [majbas_credit, 10], [cul_credit, 10], [culess_credit, 10], [culbranch_credit, 10], ["", ""], ["", ""]];
//		var dounut_in = [[majsel_credit, 10], [majbas_credit, 10], [cul_credit, 10], [culess_credit, 10], [culbranch_credit, 10]
//					   , [majsel_credit, 10],  [majbas_credit, 10], [cul_credit, 10], [culess_credit, 10],  [culbranch_credit, 10]];
	} else {
		var dounut_out = [[out_chideuk, chideuk_jol_credit], [out_remain_chideuk, esu_jol_credit - chideuk_jol_credit], ["", ""], ["", ""], ["", ""], ["", ""], ["", ""]];
		var dounut_in = [[majsel_credit, chideuk_majsel_credit], [majbas_credit, chideuk_majbas_credit], [cul_credit, chideuk_cul_credit], [culess_credit, chideuk_culess_credit], [culbranch_credit, chideuk_culbranch_credit], ["", ""], ["", ""]];
//		var dounut_out = [[out_chideuk, chideuk_jol_credit], [out_remain_chideuk, esu_jol_credit - chideuk_jol_credit], ["", ""], ["", ""], ["", ""], ["", ""], ["", ""], ["", ""]];
//		var dounut_in = [[majsel_credit, chideuk_majsel_credit], [majbas_credit, chideuk_majbas_credit], [cul_credit, chideuk_cul_credit], [culess_credit, chideuk_culess_credit], [culbranch_credit, chideuk_culbranch_credit], [etc_credit, chideuk_jol_credit - chong_chideuk], ["", ""], ["", ""]];
//		var dounut_in = [[majsel_credit, chideuk_majsel_credit], [majbas_credit, chideuk_majbas_credit], [cul_credit, chideuk_cul_credit], [culess_credit, chideuk_culess_credit], [culbranch_credit, chideuk_culbranch_credit]
//		   , [majsel_credit, sugang_majsel_credit],  [majbas_credit, sugang_majbas_credit], [cul_credit, sugang_cul_credit], [culess_credit, sugang_culess_credit],  [culbranch_credit, sugang_culbranch_credit]];
	}
	
	var dounut_out_colors = ["#bacded", "#f5dede"];
	var dounut_in_colors = ["#f77c05", "#1aafdd", "#22b1bf", "#557fc4", "#004e96", "#bacded", "#f5dede"];
//	var dounut_in_colors = ["#f77c05", "#1aafdd", "#22b1bf", "#557fc4", "#004e96", "#81c147", "#bacded", "#f5dede"];
	var legends = [majsel_credit, majbas_credit, cul_credit, culess_credit, culbranch_credit, out_chideuk, out_remain_chideuk];
//	var legends = [majsel_credit, majbas_credit, cul_credit, culess_credit, culbranch_credit, etc_credit, out_chideuk, out_remain_chideuk];
	
	$.jqplot("fixed-chart-score", [dounut_out, dounut_in], {
		series : [{
			seriesColors : dounut_out_colors,
			shadow : true,
			renderer:$.jqplot.DonutRenderer,
			rendererOptions : {
				sliceMargin : 0.1,  
				startAngle : _startAngle,
				showDataLabels : dataLabelsYn,
				totalLabel : true,
				diameter : 120,
				dataLabelPositionFactor : 0.6, 
				padding : 0,
				dataLabels : ["<div class='color05'><p>" + chideuk_jol_credit + "</p></div>", "<div class='color05'><p>" + (esu_jol_credit - chideuk_jol_credit) + "</p></div>" ],
//				dataLabels : 'value',
				highlightMouseOver : false
			}
		} ,
		{
			seriesColors : dounut_in_colors.concat(dounut_in_colors),
			shadow : true,
			renderer : $.jqplot.DonutRenderer,
			rendererOptions : {
				diameter : 90,
				innerDiameter : 50,
				sliceMargin : 0,  
				startAngle : _startAngle,
				showDataLabels : dataLabelsYn,
				dataLabelThreshold : 2.1,
				dataLabelPositionFactor : 0.5,
				dataLabels : 'value',
				highlightMouseOver : false
			}
		}], 
		grid : {
			drawGridLines : true,        
			gridLineColor : '#cccccc',
			gridLineWidth : 1.5,
			background : 'transparent',
			borderColor : 'transparent', 
			borderWidth : 0,           
			shadow : false,
			textColor : 'black'
		}, 
		legend : {
			show : true,
			labels : legends,
			location : 'e',
			textColor : '#777777',
			border : 'none',
			background : "#f6f8fd",
//			rendererOptions: {
//                numberRows: 3,
//                numberColumns: 3
//            }
		}
	});
	

	// 차트 CSS
	// dounut-in font color
	$(".jqplot-data-label").css({"color" : "#ffffff"});
	
	// dounut-out font color
	for(var idx in dounut_out_colors){
		$(".jqplot-data-label .label").eq(idx).parent("span").css({"color" : dounut_out_colors[idx], "font-weight" : "bold", "font-size" : "10px"});
	}

	// legend
	$(".jqplot-table-legend-swatch").parents("table").css({"width" : "60px", "right" : "-30px", "bottom" : "17px"});
	
	
	// legend
	for(var idx in legends){
		$(".jqplot-table-legend-swatch").eq(idx).css({"border-color" : dounut_in_colors[idx], "border-bottom-width" : "0", "margin-left" : "10px"});
	}
	
	// dounut-in background crit_total
	if(!!esu_jol_credit){
		$(".jqplot-series-canvas:last").after('<div class="canvas-bg"><span>' + esu_jol_credit + '<br>' + '졸업기준<br>학점' + '</span></div>');
		$(".canvas-bg").css({"position" : "relative", "width" : "58px", "height" : "58px", "background" : "#f3f5f6", "margin" : "38px 65px", "border-radius" : "50px", "text-align" : "center"});
		$(".canvas-bg span").css({"display" : "block", "padding-top" : "7px", "font-weight" : "bold"});
	}
	
	// 취득학점, 평균평점
	if(!!org_sum_avg_mark){
		$("table.jqplot-table-legend").before('<div class="legend-top"><div><span>취득학점 <em>' + chwideuk_hakjeom + '</em></span></div><div><span>평균평점 <em>' + org_sum_avg_mark + '</em></span></div></div>');
	}
	$("table.jqplot-table-legend").css({"bottom":"34px", "width" : "66px", "right" : "-14px", "top" : "17.5px"});
	$(".legend-top").css({"position" : "absolute", "top" : "15px", "right" : "-30px", "font-size" : "8px", "background" : "#f6f8fd", "padding" : "3px"});
	//$(".legend-top div").css({"display" : "inline-block"});
	//$(".legend-top div:nth-child(1)").css({"padding-right" : "5px"});
	$(".legend-top span").css({"font-weight" : "bold"});
	$(".legend-top span em").css({"color" : "#F16261"});
	
	// 문구
	//$("table.jqplot-table-legend").before('<span style="position:absolute;right:-30px;font-size:10px;bottom:14px"> ※ 이수학점 : 인정학점 포함한 총 취득학점</span>');
	
	// 졸업인증
	//$(".jqplot-event-canvas").after('<div class="legend-bottom"><div class="fr">졸업인증</div></div>');
	$(".legend-bottom").css({"position" : "relative", "width" : "50px", "top" : "-30px", "right" : "-155px", "text-align" : "center", "float" : "left"});
	$(".legend-bottom div").css({"padding" : "2px 3px", "font-size" : "10px", "background" : "#cccccc", "color" : "#ffffff"});
	
	if(false){
		$(".legend-bottom .fr").addClass("on");
	}
	$(".legend-bottom .on").css({"background" : "#19a15e"});
	
	// 취득학점이 0일경우 표로 전환
	if(!dataLabelsYn) {
		$(".chart_box .tab a:last-child").click();
	}
	
	var isMobile = /iPhone|iPad|iPod|Android|Mac|PPC/i.test(window.navigator.userAgent)
	if(isMobile){
		$('.canvas-bg').css('margin','38px 70px');
	}
	
	//////////////////////////////////////////////////////

	// 표형태
	var htmlStr = "";
	htmlStr += '<div class="board_area2">';
	htmlStr += '  <table class="board_main" summary="학점취득현황 내역 게시판입니다.">';
	htmlStr += '    <caption>학점취득현황</caption>';
	htmlStr += '    <colgroup>';
	htmlStr += '      <col width="*" />';
	htmlStr += '      <col width="16%" />';
	htmlStr += '      <col width="16%" />';
	htmlStr += '      <col width="16%" />';
	htmlStr += '      <col width="16%" />';
	htmlStr += '      <col width="16%" />';
	htmlStr += '    </colgroup>';
	htmlStr += '    <thead>';
	htmlStr += '      <tr>';
	htmlStr += '        <th scope="col"></th>';
	htmlStr += '        <th scope="col">전공선택</th>';
	htmlStr += '        <th scope="col">전공필수</th>';
	htmlStr += '        <th scope="col">교양선택</th>';
	htmlStr += '        <th scope="col">교양필수</th>';
	htmlStr += '        <th scope="col">교양계열</th>';
	htmlStr += '      </tr>';
	htmlStr += '    </thead>';
	htmlStr += '    <tbody>';
	htmlStr += '      <tr>';
	htmlStr += '        <th class="color06 bg01" scope="col">기준</th>';
	htmlStr += '        <td class="bg01">' + esu_majsel_credit + '</td>';
	htmlStr += '        <td class="bg01">' + esu_majbas_credit + '</td>';
	htmlStr += '        <td class="bg01">' + esu_cul_credit + '</td>';
	htmlStr += '        <td class="bg01">' + esu_culess_credit + '</td>';
	htmlStr += '        <td class="bg01">' + esu_culbranch_credit + '</td>';
	htmlStr += '      </tr>';
	htmlStr += '      <tr>';
	htmlStr += '        <th class="color05" scope="col">취득</th>';
	htmlStr += '        <td>' + chideuk_majsel_credit + '</td>';
	htmlStr += '        <td>' + chideuk_majbas_credit + '</td>';
	htmlStr += '        <td>' + chideuk_cul_credit + '</td>';
	htmlStr += '        <td>' + chideuk_culess_credit + '</td>';
	htmlStr += '        <td>' + chideuk_culbranch_credit + '</td>';
	htmlStr += '      </tr>';
	htmlStr += '      <tr>';
	htmlStr += '        <th class="color03" scope="col">수강</th>';
	htmlStr += '        <td>' + sugang_majsel_credit + '</td>';
	htmlStr += '        <td>' + sugang_majbas_credit + '</td>';
	htmlStr += '        <td>' + sugang_cul_credit + '</td>';
	htmlStr += '        <td>' + sugang_culess_credit  + '</td>';
	htmlStr += '        <td>' + sugang_culbranch_credit + '</td>';
	htmlStr += '      </tr>';
	htmlStr += '      <tr>';
	htmlStr += '        <th class="color01" scope="col">취득예정</th>';
	htmlStr += '        <td>' + (chideuk_majsel_credit + sugang_majsel_credit) + '</td>';
	htmlStr += '        <td>' + (chideuk_majbas_credit + sugang_majbas_credit) + '</td>';
	htmlStr += '        <td>' + (chideuk_cul_credit + sugang_cul_credit) + '</td>';
	htmlStr += '        <td>' + (chideuk_culess_credit + sugang_culess_credit) + '</td>';
	htmlStr += '        <td>' + (chideuk_culbranch_credit + sugang_culbranch_credit) + '</td>';
	htmlStr += '      </tr>';
	htmlStr += '    </tbody>';
	htmlStr += '  </table>';
	htmlStr += '</div>';
	
	$(".chart_box ul li.list").html(htmlStr);
	
	$('.board_main tbody th').css({"height" : "auto"});
	$('.board_main tbody td').css({"height" : "auto"});
}



function fixedDrawEduEsu(eduesu){

	var COMPLETED_TIME             = "-"; // 이수 시간  
	var SIGINUP_TIME               = "-"; // 등록 시간
 	var RESIDUAL_TIME              = "-"; // 잔여 시간
 	var dataLabelsYn = true;
 	var YEAR = "-";
 	
	if(eduesu.length>0){
		
		COMPLETED_TIME             = Number(eduesu[0].completed_time);// 이수졸업학점     
		SIGINUP_TIME               = Number(eduesu[0].siginup_time); // 이수 교양선택1
//		if(COMPLETED_TIME>SIGINUP_TIME){
//			COMPLETED_TIME=SIGINUP_TIME;
//		}
		RESIDUAL_TIME              = SIGINUP_TIME-COMPLETED_TIME; //잔여시간
		YEAR					   = eduesu[0].year;
		
	}else{
		COMPLETED_TIME = 10;
		SIGINUP_TIME = 10;
		RESIDUAL_TIME = 10;
		dataLabelsYn = false;
//		var htmlStr = "";
//		htmlStr += '이수할 교육이 없습니다.';
//		$(".chart_box ul li").html(htmlStr);
//		return;
	}
	
	
	
	var out_esu  	 = "이수";
	
	var COMPLETED_TIME_    = "이수시간";
	var SIGINUP_TIME_      = "등록시간";
	var RESIDUAL_TIME_ 	  = "잔여시간";
	var org_sum_avg_mark   ="";
	
	// 그래프 각도
	var _startAngle = -20;
	var angleControl = SIGINUP_TIME;
	
	if(angleControl >= 140){
		_startAngle = -20;
	} else if(angleControl >= 120){
		_startAngle = -15;
	} else if(angleControl >= 100){
		_startAngle = -10;
	} else if(angleControl >= 80){
		_startAngle = 0;
	} else if(angleControl >= 60){
		_startAngle = 20;
	} else if(angleControl >= 50){
		_startAngle = 20;
	} else if(angleControl >= 40){
		_startAngle = 50;
	} else if(angleControl >= 30){
		_startAngle = 60;
	} else if(angleControl >= 20){
		_startAngle = 140;
	} else if(angleControl >= 0){
		_startAngle = 140;
	}
	
	_dataLabels = " ";
	if(COMPLETED_TIME == 0){
		_dataLabels = "<br>";
	}
	
	var dounut_out = [[SIGINUP_TIME_, SIGINUP_TIME], ["", ""]];
	var dounut_in = [[COMPLETED_TIME_, COMPLETED_TIME], [RESIDUAL_TIME_, RESIDUAL_TIME] ];

	var dounut_out_colors = ["#bacded", "#f5dede"];
	var dounut_in_colors = ["#f16261", "#63a8eb"];
	var legends = [COMPLETED_TIME_, RESIDUAL_TIME_];
	
	$.jqplot("fixed-chart-score", [dounut_in], {
		series : [
//			{
//			seriesColors : dounut_out_colors,
//			shadow : false,
//			renderer:$.jqplot.DonutRenderer,
//			rendererOptions : {
//				sliceMargin : 0.1,  
//				startAngle : _startAngle,
//				showDataLabels : dataLabelsYn,
//				totalLabel : true,
//				diameter : 120,
//				dataLabelPositionFactor : 2, 
//				padding : 0,
//				dataLabels : ["<div class='color01'><p>" + SIGINUP_TIME_ + _dataLabels + SIGINUP_TIME + "</p></div>"],
//				highlightMouseOver : false
//			}
//		} ,
		{
			seriesColors : dounut_in_colors.concat(dounut_in_colors),
			shadow : true,
			renderer : $.jqplot.DonutRenderer,
			rendererOptions : {
				diameter : 110,
				innerDiameter : 50,
				sliceMargin : 0,  
				startAngle : _startAngle,
				showDataLabels : dataLabelsYn,
				dataLabelThreshold : 2.1,
				dataLabelPositionFactor : 0.5,
				dataLabels : 'value',
				dataLabelFormatString: '%s',
				highlightMouseOver : false
			}
		}], 
		grid : {
			drawGridLines : true,        
			gridLineColor : '#cccccc',
			gridLineWidth : 1.5,
			background : 'transparent',
			borderColor : 'transparent', 
			borderWidth : 0,           
			shadow : false             
		}, 
		legend : {
			show : true,
			labels : legends,
			location : 'e',
			textColor : '#777777',
			border : 'none',
			background : "#f6f8fd",
		}
	});
	

	// 차트 CSS
	// dounut-in font color
	$(".jqplot-data-label").css({"color" : "#ffffff"});
	
	// dounut-out font color
	for(var idx in dounut_out_colors){
		$(".jqplot-data-label .label").eq(idx).parent("span").css({"color" : dounut_out_colors[idx], "font-weight" : "bold", "font-size" : "10px"});
	}

	// legend
	$(".jqplot-table-legend-swatch").parents("table").css({"width" : "60px", "right" : "-30px", "bottom" : "17px"});
	
	
	// legend
	for(var idx in legends){
		$(".jqplot-table-legend-swatch").eq(idx).css({"border-color" : dounut_in_colors[idx], "border-bottom-width" : "0", "margin-left" : "10px"});
	}
	
	// dounut-in background crit_total
	if(!!SIGINUP_TIME){
		$(".jqplot-series-canvas:last").after('<div class="canvas-bg"><span>' + (dataLabelsYn == false ? "-" : SIGINUP_TIME) + '<br>' + '필수충족<br>시간' + '</span></div>');
		$(".canvas-bg").css({"position" : "relative", "width" : "58px", "height" : "58px", "background" : "#f3f5f6", "margin" : "39px 67px", "border-radius" : "50px", "text-align" : "center"});
		$(".canvas-bg span").css({"display" : "block", "padding-top" : "7px", "font-weight" : "bold"});
	}
	
	// 취득학점, 평균평점
	if(!!org_sum_avg_mark){
		$("table.jqplot-table-legend").before('<div class="legend-top"><div><span>취득학점 <em>' + (dataLabelsYn == false ? "-" : SIGINUP_TIME) + '</em></span></div><div><span>평균평점 <em>' + org_sum_avg_mark + '</em></span></div></div>');
	}
	$("table.jqplot-table-legend").css({"bottom":"34px", "width" : "66px", "right" : "13px"});
	$(".legend-top").css({"position" : "absolute", "top" : "15px", "right" : "-30px", "font-size" : "8px", "background" : "#f6f8fd", "padding" : "3px"});
	//$(".legend-top div").css({"display" : "inline-block"});
	//$(".legend-top div:nth-child(1)").css({"padding-right" : "5px"});
	$(".legend-top span").css({"font-weight" : "bold"});
	$(".legend-top span em").css({"color" : "#F16261"});

	// 문구
	//$("table.jqplot-table-legend").before('<span style="position:absolute;right:-30px;font-size:10px;bottom:14px"> ※ 이수학점 : 인정학점 포함한 총 취득학점</span>');
	
	// 졸업인증
	//$(".jqplot-event-canvas").after('<div class="legend-bottom"><div class="fr">졸업인증</div></div>');
	$(".legend-bottom").css({"position" : "relative", "width" : "50px", "top" : "-30px", "right" : "-155px", "text-align" : "center", "float" : "left"});
	$(".legend-bottom div").css({"padding" : "2px 3px", "font-size" : "10px", "background" : "#cccccc", "color" : "#ffffff"});
	
	if(false){
		$(".legend-bottom .fr").addClass("on");
	}
	$(".legend-bottom .on").css({"background" : "#19a15e"});
	
	$(".chart_box h2").html("교육이수시간(" + YEAR + "년도)");
	
	//////////////////////////////////////////////////////
	var isMobile = /iPhone|iPad|iPod|Android|Mac|PPC/i.test(window.navigator.userAgent)
	if(isMobile){
		$('.canvas-bg').css('margin','38px 68px');
	}

}


var yaxisMaxCnt = 10;
var yaxisMaxTick = 2;
var refresh_plot;

function fixedDrawResearchChart(list) {
	var getResearchList = list;
	
	var date = new Date();
	var curr_year = date.getFullYear();
	
	var customLables = ["논문", "단행본", "발표", "개인전\n및 전시", "지적\n재산권", "기술이전", "수상"];
	var customSeriesColors = ["#6ba63a", "#aeb622", "#ffb103", "#f77b00", "#e84b18", "#8b25ad", "#683ab7"];
	var fromYear = "";
	var toYear = "";
	
	var r1_cnt	= 0,
		r2_cnt	= 0,
		r3_cnt	= 0,
		r4_cnt	= 0,
		r5_cnt	= 0,
		r6_cnt	= 0,
		r7_cnt	= 0;
	
	var countList = [];
	
//	$("#ul > li:eq(0) > span:eq(0)").html("");
	
	var plot; // jqplot 초기화를 위한 변수
	if (!!getResearchList && getResearchList.length > 0) {
		for (var i = getResearchList.length - 1; i >= 0; i--) {
			var getResearch = getResearchList[i];
			fromYear = getResearchList[i].from_year;
			toYear = getResearchList[i].to_year;
			
			r1_cnt += parseInt(getResearch.thss_doc_cnt);
			r2_cnt += parseInt(getResearch.sbook_cnt);
			r3_cnt += parseInt(getResearch.presn_cnt);
			r4_cnt += parseInt(getResearch.exbt_cnt);
			r5_cnt += parseInt(getResearch.illt_cnt);
			r6_cnt += parseInt(getResearch.tech_tran_cnt);
			r7_cnt += parseInt(getResearch.awd_cnt);
		}
		
//		$("#ul > li:eq(0) > span:eq(0)").html(fromYear + "년 ~ " + toYear + "년(개인)");
	}
	
	countList.push(r1_cnt);
	countList.push(r2_cnt);
	countList.push(r3_cnt);
	countList.push(r4_cnt);
	countList.push(r5_cnt);
	countList.push(r6_cnt);
	countList.push(r7_cnt);
	
	if (Math.max.apply(null, countList) > 10) {
		if (Math.max.apply(null, countList) > 100) {
			yaxisMaxTick = 40;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countList) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countList) > 50) {
			yaxisMaxTick = 20;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countList) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countList) > 30) {
			yaxisMaxTick = 5;
			yaxisMaxCnt = Math.ceil(Math.max.apply(null, countList) / 10) * 10;
		} else {
			yaxisMaxCnt = Math.max.apply(null, countList) + 1;
		}
	}
	
	plot = $.jqplot('fixed_research_chart', [countList], {
		height : 140,
		animate : true,
		stackSeries : false,
		seriesDefaults : {
			renderer : $.jqplot.BarRenderer,
			rendererOptions : {
				filltoZero : true,
				highlightMouseOver : false,
				varyBarColor:true
			},
			pointLabels : {
				show : true,
				stackedValue : true
			}
		},
		highlighter : {
			show : true,
			sizeAdjust : 5.5,
			useAxexformatters : false,
			tooltipAxes : 'y',
			tooltipLocation : 'ne'
		},
		grid : {
			drawBorder : false,
			background : '#ffffff',
			shadow : false
		}, 
		seriesColors : customSeriesColors,
		axes : {
			xaxis : {
				renderer : $.jqplot.CategoryAxisRenderer,
				ticks : customLables,
				tickOptions : {
					showMark : true
				},
				drawMajorGridlines : false
			},
			yaxis : {
				min : 0,
				max : yaxisMaxCnt,
				tickInterval : yaxisMaxTick,
				tickOptions : {showMark : false}
			}
		}
	});
	
	refresh_plot = plot;
}

//교수 :: 목표취업률
function fixedEmploymentChart(list) {
	var getEmploymentList = list;
	//var date = new Date();
	//var curr_year = date.getFullYear();
	//var fromYear = "";
	//var toYear = "";
	
	if(list.length){
		var employ_color = list[0].status_color;
		if(employ_color == "G"){
			var customSeriesColors = ["#054274", "#22B14C", "#808080"];
		}else if(employ_color == "Y"){
			var customSeriesColors = ["#054274", "#FFC90E", "#808080"];
		}else{
			var customSeriesColors = ["#054274", "#ED1C24", "#808080"];
		}
	}
	
	//var customLables = ["목표취업률(인원)", "달성현황(인원)", "학과상담률"];
	var customLables = ["목표취업률(인원)", "달성현황(인원)"];/*20240705 학과상담률 제거 요청*/
	var r1_cnt	= 0;
		r2_cnt	= 0;
		r3_cnt	= 0;
		r4_cnt	= 0;
		r5_cnt	= 0;
	
	var countList = [];
	
	var plot; // jqplot 초기화를 위한 변수
	if (!!getEmploymentList && getEmploymentList.length > 0) {
		for (var i = getEmploymentList.length - 1; i >= 0; i--) {
			var getEmployment = getEmploymentList[i];
			
			r1_cnt += parseFloat(getEmployment.emp_percent); //목표취업률
			r2_cnt += parseFloat(getEmployment.ach_status); //달성현황
			r3_cnt += parseFloat(getEmployment.erg_employ_cnt); //목표취업자수
			r4_cnt += parseFloat(getEmployment.emp_cnt); //취업자수
			r5_cnt += parseFloat(getEmployment.cns_rate); //학과상담률
		}
	}
	
	countList.push(r1_cnt.toFixed(1)); //목표취업률
	countList.push(r2_cnt.toFixed(1)); //달성현황
	countList.push(r5_cnt); //학과상담률
	
	// 범위 계산
	/*if (Math.max.apply(null, countList) > 10) {
		if (Math.max.apply(null, countList) > 100) {
			yaxisMaxTick = 40;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countList) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countList) > 50) {
			yaxisMaxTick = 20;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countList) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countList) > 30) {
			yaxisMaxTick = 5;
			yaxisMaxCnt = Math.ceil(Math.max.apply(null, countList) / 10) * 10;
		} else {
			yaxisMaxCnt = Math.max.apply(null, countList) + 1;
		}
	}*/
	
	plot = $.jqplot('fixed_employment_chart', [countList], {
		animate : true,
		stackSeries : false,
		seriesDefaults : {
			renderer : $.jqplot.BarRenderer,
			rendererOptions : {
				filltoZero : true,
				highlightMouseOver : false,
				varyBarColor:true,
                barWidth: 50
			},
			pointLabels : {
				labels:[r1_cnt+"%("+r3_cnt+"명)", r2_cnt+"%("+r4_cnt+"명)" , r5_cnt+"%"],
				show : true,
				stackedValue : true
			}
		},
		highlighter : {
			show : true,
			sizeAdjust : 5.5,
			useAxexformatters : false,
			tooltipAxes : 'y',
			tooltipLocation : 'ne'
		},
		grid : {
			drawBorder : false,
			background : '#ffffff',
			shadow : false
		}, 
		seriesColors : customSeriesColors,
		axes : {
			xaxis : {
				renderer : $.jqplot.CategoryAxisRenderer,
				ticks : customLables,
				tickOptions : {
					showMark : true
				},
				drawMajorGridlines : false
			},
			yaxis: {
				min:0, 
				max: 120, 
				numberTicks: 6,
				tickInterval : 20,
				tickOptions : {showMark : false}
			}
			/*yaxis : {
				min : 0,
				max : 110,
				tickInterval : 20,
				tickOptions : {showMark : false}
			}*/
		}
		
	});
	
	/* 클릭 시 url 이동 */
    $('#fixed_employment_chart').bind('jqplotDataClick',
        function (ev, seriesIndex, pointIndex, data) {   
    		window.open("https://career.gachon.ac.kr/adminMain/a/t/main.do");
        }
    );
	
	refresh_plot = plot;
}

//교수 :: 목표취업률 신호등
function fixedEmploymentColor(paramData){
	var state = paramData.length > 0;
	
	if(!_G_IS_MOBILE){
		$('.state_box').css("margin-top","27px");
	}
	if(state) {
		var dept_nm = paramData[0].dept_nm;
		var current_emp = paramData[0].current_emp;
		var erg_employ_cnt = paramData[0].erg_employ_cnt;
		
		
		var employ_color = paramData[0].status_color;
		$(".fixed_employment_head").append('<p style="font-size: 12px;display: inline;padding: 0% 0% 0% 3%;background: url(/eXPortal/gc/images/bul01.png) no-repeat 0 50%;">'+dept_nm+'</p>');
		$(".fixed-employment-color").append('<ul style="border: 1px solid #a3a29c;"> <li style="padding: 4px;font-size: 11px;">양호 <img style="width: 13px;padding-bottom: 1px;" src="/eXPortal/gc/images/green.png" alt="양호"/> </li> <li style="padding: 4px;font-size: 11px;">보통 <img style="width: 13px;padding-bottom: 3px;" src="/eXPortal/gc/images/yellow.png" alt="보통"/></li> <li style="padding: 4px;font-size: 11px;">부족 <img style="width: 13px;padding-bottom: 3px;" src="/eXPortal/gc/images/red.png" alt="부족"/></li> </ul>');
	
	} else {
		$(".fixed_employment_head").append('<p style="font-size: 12px;padding-left: 1%;">'+"조회되는 학과가 없습니다."+'</p>');
	}
}

function fixedDrawResearchChart2(data) {
	var getResearchList = data;
	
	var date = new Date();
	var curr_year = date.getFullYear();
	
	var customLables = ["논문", "단행본", "발표", "개인전\n및 전시", "지적\n재산권", "기술이전", "수상"];
	var customSeriesColors = ["#ffb103", "#683ab7"];
	var year = [];
	
	var r1_cnt	= 0,
		r2_cnt	= 0,
		r3_cnt	= 0,
		r4_cnt	= 0,
		r5_cnt	= 0,
		r6_cnt	= 0,
		r7_cnt	= 0;
	
	var s1_cnt	= 0,
		s2_cnt	= 0,
		s3_cnt	= 0,
		s4_cnt	= 0,
		s5_cnt	= 0,
		s6_cnt	= 0,
		s7_cnt	= 0;
	
	var countList = [];
	var countListS = [];
	var evalYear = "";
	var schYear = "";
	
	var plot; // jqplot 초기화를 위한 변수
	if (!!getResearchList && getResearchList.length > 0) {
		for (var i = 0; i < getResearchList.length; i++) {
			var getResearch = getResearchList[i]
			if(getResearch.prof_nm != "AVG") {
				r1_cnt += parseInt(getResearch.thss_doc_cnt);
				r2_cnt += parseInt(getResearch.sbook_cnt);
				r3_cnt += parseInt(getResearch.presn_cnt);
				r4_cnt += parseInt(getResearch.exbt_cnt);
				r5_cnt += parseInt(getResearch.illt_cnt);
				r6_cnt += parseInt(getResearch.tech_tran_cnt);
				r7_cnt += parseInt(getResearch.awd_cnt);
			} else {
				s1_cnt += parseInt(getResearch.thss_doc_cnt);
				s2_cnt += parseInt(getResearch.sbook_cnt);
				s3_cnt += parseInt(getResearch.presn_cnt);
				s4_cnt += parseInt(getResearch.exbt_cnt);
				s5_cnt += parseInt(getResearch.illt_cnt);
				s6_cnt += parseInt(getResearch.tech_tran_cnt);
				s7_cnt += parseInt(getResearch.awd_cnt);
				evalYear = getResearch.eval_year;
				schYear = getResearch.srch_year;
			}
		}
	}
	
	year.push("교원평균(3년)");
	countListS.push(s1_cnt);
	countListS.push(s2_cnt);
	countListS.push(s3_cnt);
	countListS.push(s4_cnt);
	countListS.push(s5_cnt);
	countListS.push(s6_cnt);
	countListS.push(s7_cnt);
	
	year.push("나의실적(" + evalYear + ")");
	countList.push(r1_cnt);
	countList.push(r2_cnt);
	countList.push(r3_cnt);
	countList.push(r4_cnt);
	countList.push(r5_cnt);
	countList.push(r6_cnt);
	countList.push(r7_cnt);
	
	if (Math.max.apply(null, countListS) > 10) {
		
		if (Math.max.apply(null, countListS) > 5000) {
			yaxisMaxTick = 2000;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 1000) * 1000) + 2000;
		} else if (Math.max.apply(null, countListS) > 1000) {
			yaxisMaxTick = 500;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 1000) * 1000) + 500;
		} else if (Math.max.apply(null, countListS) > 500) {
			yaxisMaxTick = 100;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 100) * 100) + 100;
		} else if (Math.max.apply(null, countListS) > 200) {
			yaxisMaxTick = 50;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 10) * 10) + 50;
		} else if (Math.max.apply(null, countListS) > 100) {
			yaxisMaxTick = 20;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countListS) > 50) {
			yaxisMaxTick = 10;
			yaxisMaxCnt = (Math.ceil(Math.max.apply(null, countListS) / 10) * 10) + 30;
		} else if (Math.max.apply(null, countListS) > 30) {
			yaxisMaxTick = 5;
			yaxisMaxCnt = Math.ceil(Math.max.apply(null, countListS) / 10) * 10;
		} else {
			yaxisMaxCnt = Math.max.apply(null, countListS) + 1;
		}
	}
	
	plot = $.jqplot('fixed_research_chart', [countListS, countList], {
		height : 140,
		animate : true,
		stackSeries : false,
		seriesDefaults : {
			renderer : $.jqplot.BarRenderer,
			rendererOptions : {
				filltoZero : true,
				highlightMouseOver : true
			},
			pointLabels : {
				show : true,
				stackedValue : true
			}
		},
		highlighter : {
			show : true,
			sizeAdjust : 5.5,
			useAxexformatters : false,
			tooltipAxes : 'y',
			tooltipLocation : 'ne'
		},
		legend : {
			show : true,
			labels : year,
			placement : 'outsideGrid',
			location : 'e'
		},
		seriesColors : customSeriesColors,
		grid : {
			drawBorder : false,
			background : '#ffffff',
			shadow : false
		}, 
		axes : {
			xaxis : {
				renderer : $.jqplot.CategoryAxisRenderer,
				ticks : customLables,
				tickOptions : {
					showMark : true
				},
				drawMajorGridlines : false
			},
			yaxis : {
				min : 0,
				max : yaxisMaxCnt,
				tickInterval : yaxisMaxTick,
				tickOptions : {showMark : false},
//				label : schYear + "\n~\n" + evalYear
			}
		}
	});
	
	refresh_plot = plot;
}

function fixedDrawTimeTable(timetable){
	// 그래프, 표 탭
	
	var todayLabel           = getTodayLabel(); 
	
	var subject_nm_kor       = "";
	var start_time           = "";
	var end_time             = "";
	var hakgir               = "";
	var year                 = "";
	var loc_nm               = "";
	var chair_type           = "";
	var class_cd             = "";
	var day                  = "";
	var nm                   = "";
	
	var htmlStr = "";
	htmlStr += '<br>'
	htmlStr += '<div class="lecture_box2" style="overflow: auto;height: 120px;white-space: nowrap">';
	if(timetable.length<1){
//		htmlStr += '<li> 오늘 등록된 시간표가 없습니다.</li>';
		htmlStr += "<dl style=\"text-align:center;margin-top:45px\"><span>오늘 등록된 시간표가 없습니다.</span></dl>";
	}
	if(!!timetable){
		
		for(var idx in timetable){
			
			subject_nm_kor  = timetable[idx].subject_nm_kor;
			start_time      = timetable[idx].start_time;
			tmp_start_time  = start_time.substring(0,2)
			start_time      = tmp_start_time.concat(':' , start_time.substring(2,4))
			end_time        = timetable[idx].end_time;
			tmp_end_time  = end_time.substring(0,2)
			end_time      = tmp_end_time.concat(':' , end_time.substring(2,4))
			hakgi           = timetable[idx].hakgi;
			year            = timetable[idx].year;
			loc_nm          = timetable[idx].loc_nm;
			chair_type      = timetable[idx].chair_type;
			class_cd        = timetable[idx].class_cd;
			period_nm		= timetable[idx].period_nm;
			nm              = timetable[idx].nm;
//			htmlStr += '<li title="' + start_time + '~' +end_time + ' ' +subject_nm_kor + '(' + chair_type + ')' + ' - ' + loc_nm + '"';
//			htmlStr += 'style="overflow:hidden;text-overflow:ellipsis;white-space: nowrap;margin-bottom:5px"';
//			htmlStr += '>';
//			htmlStr += ' <strong>' + start_time + '~' +end_time + '</strong> ' +subject_nm_kor + '(' + chair_type + ')' + ' - ' + loc_nm;
//			htmlStr += '</li>';
			
			htmlStr += "<dl class='lecture_list2' style='width:100%'>";
			htmlStr += "  <dt>" + period_nm + "<span> " + start_time + "~" + end_time + "</span></dt>";
			htmlStr += "  <dd style='width:60%'>";
			htmlStr += "      <span title='" + subject_nm_kor + "(" + chair_type + ") " + loc_nm + "'>" + subject_nm_kor + "(" + chair_type + ") " + loc_nm + "</span>";
			htmlStr += "  </dd>"
			htmlStr += "</dl>";
//			htmlStr += '<br>'
				
			
				
			
		}   
	}
	
	htmlStr += '</div>';
	

	// 표형태
	
	
	
	$(".chart_box ul li.list").html(htmlStr);
		
}


function getTodayLabel() {
    
    var week = new Array('sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat');
    
    var today = new Date().getDay();
    var todayLabel = week[today];
    
    return todayLabel;
}

function getTodayLabel() {
    
	$.ajax({
		type 		:"post",
		url 		: "/gc/fixed/GenGmail.eps",
		data 		: $("#fixedForm").serialize(),
		dataType 	: "json",
		async 		: true,
		success 	: function(data){

			// 3대지표
			fixedDrawPointer(data.pointer);
		},
		error 		: function (error) {
		}
	});
}



