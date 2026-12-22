
var exportalUI = {};

exportalUI.contextPath = "";

exportalUI.common = function() {
  this.openUrl = function(psUrl, psTitle, psTarget) {
    if(psUrl == null || psUrl == 'undefined' || psUrl == '') {
      return false;
    }
    
    var width = $(window).width();
    var height = $(window).height();
    
    if(psTarget === "popup") {
      window.open(psUrl, psTitle, "width=" + width + ", height=" + height + ",resizable=yes,status=no,location=yes,menubar=yes,scrollbars=yes,titlebar=yes,toolbar=yes");
    } else if(psTarget === "tab") {
      window.open(psUrl, psTitle);
    } else if(psTarget === "self") {
      window.open(psUrl, "_self");
    }
  };
};

var exportalUICommon = new exportalUI.common();

exportalUI.imageSlider = function(poAttr) {
  var duration = poAttr.duration;
  if(duration == null || duration == "undefined") {
    poAttr.duration = 500;
  }
  
  var slideInterval = poAttr.slideInterval;
  if(slideInterval == null || slideInterval == "undefined") {
    poAttr.slideInterval = 5000;
  }
  
  var imageWidth = poAttr.imageWidth;
  if(imageWidth == null || imageWidth == "undefined") {
    alert("imageWidth is null.");
    return false;
  }
  
  var imageHeight = poAttr.imageHeight;
    if(imageHeight == null || imageHeight == "undefined") {
    alert("imageHeight is null.");
    return false;
  }
  
  var slideWrapper = poAttr.slideWrapper;
  if(slideWrapper == null || slideWrapper == "undefined") {
    alert("slideWrapper is null.");
    return false;
  }
  
  poAttr.intervalId = null;
  poAttr.reqUserStop = false;
  poAttr.isInAnimate = false;
  
  this.attr = poAttr;

  this.leftSlide = function(psId) {
    var attr = window[psId].attr;

    if(attr.isInAnimate == true) {
      return false;
    }
    
    attr.isInAnimate = true;
    var $liList = $("#" + psId + " ul:first > li");

    $liList.each(function() {
      $(this).animate({
        left: "-=" + attr.imageWidth
      }, 
      {
        duration : attr.duration
      });
    }).promise().done(function () {
      $liList.each(function() {
        var left = $(this).css("left");
        left = Number(left.replace("px", ""));
      
        if(left < 0) {
          $(this).css("left", (attr.imageWidth * (attr.horizontalLength - 1)) + "px");
          return false;
        }
      });
      
      attr.isInAnimate = false;
    });
  };

  this.rightSlide = function(psId) {
    var attr = window[psId].attr;
    
    if(attr.isInAnimate == true) {
      return false;
    }
    
    attr.isInAnimate = true;
    
    var $liList = $("#" + psId + " ul:first > li");
    var maxLeft = 0;
    var $lastChild = null;
    
    $liList.each(function() {
      var left = $(this).css("left");
      left = Number(left.replace("px", ""));
    
      if(maxLeft <= left) {
        maxLeft = left;
        $lastChild = $(this);
      }
    });
    
    $lastChild.css("left", "-" + attr.imageWidth + "px");
    
    $liList.each(function(pnIdx) {
      $(this).animate({
        left: "+=" + attr.imageWidth
      }, 
      {
        duration : attr.duration
      });
    }).promise().done(function () {
      attr.isInAnimate = false;
    });
  };

  this.upSlide = function(psId) {
    var attr = window[psId].attr;
    
    if(attr.isInAnimate == true) {
      return false;
    }
    
    attr.isInAnimate = true;

    var $liList = $("#" + psId + " ul:first > li");
    
    $liList.each(function(pnIdx) {
      $(this).animate({
        top: "-=" + attr.imageHeight
      },
      {
        duration : attr.duration
      });
    }).promise().done(function () {
      $liList.each(function() {
        var top = $(this).css("top");
        top = Number(top.replace("px", ""));
      
        if(top < 0) {
          $(this).css("top", (attr.imageHeight * (attr.verticalLength - 1)) + "px");
        }
      });
      
      attr.isInAnimate = false;
    });
  };

  this.downSlide = function(psId) {
    var attr = window[psId].attr;

    if(attr.isInAnimate == true) {
      return false;
    }
    
    attr.isInAnimate = true;
    
    var maxTop = 0;
    var $lastChild = null;
    
    var $liList = $("#" + psId + " ul:first > li");
    
    $liList.each(function() {
      var top = $(this).css("top");
      top = Number(top.replace("px", ""));
    
      if(maxTop <= top) {
        maxTop = top;
        $lastChild = $(this);
      }
    });
    
    $lastChild.css("top", "-" + attr.imageHeight + "px");
    
    $liList.each(function(pnIdx) {
      $(this).animate({
        top: "+=" + attr.imageHeight
      }, 
      {
        duration : attr.duration
      });
    }).promise().done(function () {
      attr.isInAnimate = false;
    });
  };

  this.pauseSlide = function(psId) {
    var attr = window[psId].attr;

    if(attr.reqUserStop == true) {
      attr.reqUserStop = false;
    } else {
      attr.reqUserStop = true; 
    }
  };

  this.stopAutoSlide = function(psId) {
    var attr = window[psId].attr;

    if(attr.intervalId != null) {
      clearTimeout(attr.intervalId);
    }
  };

  this.startHorizontalAutoSlide = function(psId) {
    var attr = window[psId].attr;
    
    if(attr.reqUserStop == true) {
      if(attr.intervalId != null) {
        clearTimeout(attr.intervalId);
      }
      return;
    }
    
    var _this = this;

    attr.intervalId = setTimeout(function(){ _this.leftSlide(psId); _this.startHorizontalAutoSlide(psId); }, attr.slideInterval);
  };

  this.startVerticalAutoSlide = function(psId) {
    var attr = window[psId].attr;
    if(attr.reqUserStop == true) {
      if(attr.intervalId != null) {
        clearTimeout(attr.intervalId);
      }
      return;
    }
    
    var _this = this;
    
    attr.intervalId = setTimeout(function(){ _this.upSlide(psId); _this.startVerticalAutoSlide(psId); }, attr.slideInterval);
  };
  
  this.viewLinkPage = function(psUrl, psTitle, psTarget) {
    exportalUICommon.openUrl(psUrl, psTitle, psTarget);
  };
  
  this.loadImage = function(psId) {
    var $imgList = $("#" + psId + " img");
    
    $imgList.each(function() {
      $(this).mouseleave();
    }).promise().done(function () {
      $("#" + psId).css("visibility", "visible");
    });
  };
  
  this.imageInfo = {};
  
  this.init = function(poImageInfo) {
    if(poImageInfo == null) {
      poImageInfo = [];
    }
    this.imageInfo = poImageInfo;
  };
  
  this.cache = {};
  
  this.setImagePath = function(poImg, eventId, orgId) {
    var imageId = null;
    var currentSrc = $(poImg).attr("src");
    
    if(this.imageHandler != null && (typeof this.imageHandler === "function")) {
      var img = null;
      for(var i = 0 ; i < this.imageInfo.length ; i++) {
        var obj = this.imageInfo[i];
        
        if(obj.icon_id === orgId) {
          img = obj;
          break;
        }
      }
      
      imageId = this.imageHandler(eventId, img);
    }
    
    if(imageId == null) {
      imageId = orgId;
    }

    var imageSrc = null;
    
    var cacheName = imageId + "_" + eventId;
    
    if(this.cache[cacheName] != null) {
      imageSrc = this.cache[cacheName];
    } else {
      var len = this.imageInfo.length;
      
      for(var i = 0 ; i < len ; i++) {
        var image = this.imageInfo[i];
        
        if(image.icon_id === imageId) {
          if(eventId === "mouseover") {
            imageSrc = image.image_path_o;
            if(imageSrc == null) {
              imageSrc = image.image_path;
            }
          } else if(eventId === "mouseleave") {
            imageSrc = image.image_path;
          }
          
          break;
        } else {
          var etcImageList = image.etc_image;
          
          if(etcImageList != null && etcImageList.length > 0) {
            var etcLen = etcImageList.length;
            
            for(var j = 0 ; j < etcLen ; j++) {
              var etcImage = etcImageList[j];
              if(etcImage.etc_icon_id === imageId) {
                imageSrc = etcImage.image_path;
                break;
              }
              
              if(imageSrc != null) {
                break;
              }
            } 
          }
        }
      }
      
      if(imageSrc == null) {
        imageSrc = "/eXPortal/images/noimage.png";
      } else {
        this.cache[cacheName] = imageSrc;
      }
    }
    
    if(imageSrc.indexOf(currentSrc, imageSrc.length - currentSrc.length) === -1) {
      var src = exportalUI.contextPath + "/" + imageSrc;
      src = src.replace(new RegExp("[/]+", "g"), "/");
      $(poImg).attr("src", src);
    }
    
    $(poImg).attr("data-image", imageId);
  };
};

exportalUI.quickLink = function(pquickLinkId) {
  this.quickLinkId = pquickLinkId;
  this.imageInfo = {};
  
  this.MODE = {
      EDIT : "edit",
      READ : "read"
  };
  
  this.mode = this.MODE.READ;
  
/*  this.init = function() {
    $("#" + this.quickLinkId).sortable({
        items: "li:not(.ui-state-disabled)",
        cursor: "move",
        update: function (event, ui) {
          updateCallback(this);
        }
    });
    
    $("#" + this.quickLinkId).disableSelection();
    
    updateMode(this);
  };*/
  
  this.loadImage = function(psId) {
    var $imgList = $("#" + psId + " img");
    
    $imgList.each(function() {
      $(this).mouseleave();
    }).promise().done(function () {
      $("#" + psId).css("visibility", "visible");
    });
  };
  
  this.init = function(poImageInfo) {
    if(poImageInfo == null) {
      poImageInfo = [];
    }
    
    this.imageInfo = poImageInfo;
    
    $("#" + this.quickLinkId).sortable({
      items: "li:not(.ui-state-disabled)",
      cursor: "move",
      update: function (event, ui) {
        /*updateCallback(this);*/
      }
    });
    
    $("#" + this.quickLinkId).disableSelection();
    
    updateMode(this);
  };
  
  this.cache = {};
  
  this.setImagePath = function(poImg, eventId, orgId) {
    var imageId = null;
    var currentSrc = $(poImg).attr("src");
    
    if(this.imageHandler != null && (typeof this.imageHandler === "function")) {
      var img = null;
      for(var i = 0 ; i < this.imageInfo.length ; i++) {
        var obj = this.imageInfo[i];
        
        if(obj.icon_id === orgId) {
          img = obj;
          break;
        }
      }
      
      imageId = this.imageHandler(eventId, img);
    }
    
    if(imageId == null) {
      imageId = orgId;
    }

    var imageSrc = null;
    
    var cacheName = imageId + "_" + eventId;
    
    if(this.cache[cacheName] != null) {
      imageSrc = this.cache[cacheName];
    } else {
      var len = this.imageInfo.length;
      
      for(var i = 0 ; i < len ; i++) {
        var image = this.imageInfo[i];
        
        if(image.icon_id === imageId) {
          if(eventId === "mouseover") {
            imageSrc = image.image_path_o;
            if(imageSrc == null) {
              imageSrc = image.image_path;
            }
          } else if(eventId === "mouseleave") {
            imageSrc = image.image_path;
          }
          
          break;
        } else {
          var etcImageList = image.etc_image;
          
          if(etcImageList != null && etcImageList.length > 0) {
            var etcLen = etcImageList.length;
            
            for(var j = 0 ; j < etcLen ; j++) {
              var etcImage = etcImageList[j];
              if(etcImage.etc_icon_id === imageId) {
                imageSrc = etcImage.image_path;
                break;
              }
              
              if(imageSrc != null) {
                break;
              }
            } 
          }
        }
      }
      
      if(imageSrc == null) {
        imageSrc = "/eXPortal/images/noimage.png";
      } else {
        this.cache[cacheName] = imageSrc;
      }
    }
    
    if(imageSrc.indexOf(currentSrc, imageSrc.length - currentSrc.length) === -1) {
      var src = exportalUI.contextPath + "/" + imageSrc;
      src = src.replace(new RegExp("[/]+", "g"), "/");
      $(poImg).attr("src", src);
    }
  };

  this.setUpdateCallback = function(callback) {
    this.customUpdateCallback = callback;
  };

  this.moveLeft = function(){
    var firstChild = $("#"+ this.quickLinkId +" li:first-child");
    var lastChild = $("#"+ this.quickLinkId + " li:last-child");
    
    var isFixed = firstChild.attr("data-fixed");
    
    if(isFixed == "true") {
      firstChild = firstChild.next();
    }
    
    if(lastChild.is(":visible") == false) {
      var firstInvisibleQuickLink = getFirstInvisibleQuickLink(lastChild);
      
      if(firstInvisibleQuickLink.is(":visible") == false) {
          firstInvisibleQuickLink.show();
          firstChild.hide();
      }
    }
    
    firstChild.insertAfter(lastChild);
    
    /*updateCallback(this);*/
  };
  
  this.moveRight = function(){
    var firstChild = $("#"+ this.quickLinkId +" li:first-child");
    var lastChild = $("#"+ this.quickLinkId + " li:last-child");
    
    var isFixed = firstChild.attr("data-fixed");
    
    if(isFixed == "true") {
      firstChild = firstChild.next();
    }
    
    if(lastChild.is(":visible") == false) {
        var lastVisibleQuickLink = getLastVisibleQuickLink(lastChild.prev());
        lastVisibleQuickLink.hide();        
        lastChild.show();
    }
    
    lastChild.insertBefore(firstChild);
    
    /*updateCallback(this);*/
  };
  
  this.serializeQuickLink = function() {
    return $( "#" + this.quickLinkId ).sortable("serialize", {key: "item", attribute: "id", });
  };

  this.clickQuickLink = function(obj) {
	  var linkParam;
	  var userId ;
		$.ajax({
			type : "post",
			dataType : "json",
			url : "/gc/fixed/YetaParamEncode.eps",
			async :false,
			data : {
			},
			success : function(data) {
				if (data.linkParamEnc &&data.userId) {
					linkParam =data.linkParamEnc;
					userId =data.userId;
				}
				
			}
		});
    if(this.mode == this.MODE.READ) {
      var link = $(obj).attr("data-link");
      var linktype = $(obj).attr("data-linktype");
      var title = $(obj).attr("title");
      
      if(!link) {
        return;
      }
      
      if(title == "(구)학사행정" || title == "(구)전자결재" ){
    	  var agent = navigator.userAgent.toLowerCase();
    	  if ( !((navigator.appName == 'Netscape' && navigator.userAgent.search('Trident') != -1) || (agent.indexOf("msie") != -1)) ) {
	     	 alert('해당 시스템 이용을 위해서는 반드시 Internet Explorer 로 접속하셔야 합니다. 현재 브라우저 종료 후, Internet Explorer 로 다시 접속 후 이용 바랍니다.');
	     	 return;
    	  }
      }else if(title =="연말정산"){
    	  var loginUrl = 'https://yearend.gachon.ac.kr'
          var contextpath = '2025'
          var  callUrl ="&SYSTEM_CODE=201710003&companycode=00001&user_id="+userId+"&dec_code="+linkParam;
    	  link = loginUrl+"/"+contextpath+"/login/loginDirectSha256.do?callback=a"+callUrl;
    	  
      }
      
      //가천웹하드, 가천웹하드(게스트) ==> explore 차단
      if(title == "가천웹하드" || title == "가천웹하드(게스트)" ){
    	  var agent = navigator.userAgent.toLowerCase();
    	  if ( !((navigator.appName == 'Netscape' && navigator.userAgent.search('Trident') != -1) || (agent.indexOf("msie") != -1)) ) {
	     	 alert('웹하드 서비스는 2021년 12월 31일까지만 사용 가능합니다.\n자세한 내용은 학교홈페이지 공지사항을 참고 바랍니다.\n웹하드는 IE(인터넷 익스플로러)만 지원합니다.\nIE 브라우저로 다시 접속 바랍니다.');
	     	 return;
    	  }else{
    		 alert('웹하드 서비스는 2021년 12월 31일까지만 사용 가능합니다.\n자세한 내용은 학교홈페이지 공지사항을 참고 바랍니다.');
    	  	}
    	  }
      
//      if(title == "코로나19 자진신고" || title == "코로나19 일별 확진자 현황"){
//     	 alert('코로나19 서비스는 2022년 3월  15일  9시 이후 사용 가능합니다.');
// 	     return;
//       }
      
//      if(title == "(구)홈페이지" ){
//    	 alert('(구)홈페이지는 현재 정상화 작업중입니다.\n접속에 불편을 드려 죄송합니다.\n최대한 빠른 시간 내에 복구하도록 하겠습니다.\n많은 양해 부탁드립니다.');
//	     return;
//      }
      
      exportalUICommon.openUrl(link, title, linktype);
    }
  };
  
  this.modeToggle = function() {
    if(this.mode == this.MODE.READ) {
      this.mode = this.MODE.EDIT;
      updateMode(this);
    } else if(this.mode == this.MODE.EDIT) {
      this.mode = this.MODE.READ;
      updateMode(this);
    }
  };
  
  this.viewMode = function() {
      this.mode = this.MODE.READ;
      updateMode(this);
  };
  
  this.editMode = function() {
    this.mode = this.MODE.EDIT;
    updateMode(this);
  };
  
  this.savePosition = function() {
    updateCallback(this);
  };
  
  function updateMode(obj) {
    if(obj.mode == obj.MODE.EDIT) {
      $("#" + obj.quickLinkId).sortable("option", "disabled", false);
    } else if(obj.mode == obj.MODE.READ) {
      $("#" + obj.quickLinkId).sortable("disable");
    }
  };
  
  function getLastVisibleQuickLink(lastQuickLink) {
    if(lastQuickLink.is(":visible") == true) {
        return lastQuickLink;
    } else {
        return getLastVisibleQuickLink(lastQuickLink.prev());
    }    
  };
  
  function getFirstInvisibleQuickLink(lastQuickLink) {
    if(lastQuickLink.is(":visible") == true) {
      if(lastQuickLink.next().is(":visible") == false) {
        return lastQuickLink.next();
      }
      
      return null;
    } else {
      return getFirstInvisibleQuickLink(lastQuickLink.prev());
    }    
  };
  
  function updateCallback(obj) {
    var serial = $("#"+ obj.quickLinkId).sortable("serialize", {key: "quickLink", attribute: "id", });
    
    $.ajax({
      type : "post"
      , async : true
      , url : exportalUI.contextPath + "/proc/com.QuickLinkPersonal.eps"
      , data :  serial
      , success : function(data) {
      }
      , error : function(jqXHR, textStatus, errorThrown) {
        console.log(textStatus);
      }
    });
  };
};

/* SessionTimer */
exportalUI.sessionTimer = {
    sessionTimeHandler : null
  , sessionTimeoutHandler : null
  , sessionTimeoutNotifyHandler : null
  , sessionTimeoutNotifyTime : 300 //세션 만료전 알림 시간 (sec)
  , isRun : false
  , serverOffset : -1
  , start : function() {
    var browserDate = new Date();

    if(exportalUI.sessionTimer.serverOffset == -1) {
      var xhr = null;
      try {
        xhr = new XMLHttpRequest();
        xhr.onreadystatechange = function() {
          if(xhr.readyState === 4) {
            var res = null;
            if(window.JSON) {
              res = JSON.parse(xhr.responseText);
            } else {
              res = eval("(" + xhr.responseText + ")");
            }
            var serverTime = res.serverTime;
            
            //UTC 기반 수정
            var tmLoc = new Date();
            clientTime = Math.floor((tmLoc.getTime() + tmLoc.getTimezoneOffset() * 60000) / 1000);
            
            exportalUI.sessionTimer.serverOffset = clientTime - serverTime;
        	
            if(exportalUI.sessionTimer.isRun == false) {	
              exportalUI.sessionTimer.isRun = true;	
              exportalUI.sessionTimer.run();	
            }
          }
        };
        xhr.open('POST', exportalUI.contextPath + '/proc/com.ServerTime.eps', true);
        xhr.send(null);
      } catch(e) {
        exportalUI.sessionTimer.serverOffset = -1;
      }
    }
    if(exportalUI.sessionTimer.isRun == false) {
      exportalUI.sessionTimer.isRun = true;
      exportalUI.sessionTimer.run();
    }
  }
  , run : function() {
    var sessionTime = null;
    var cookieValue = exportalUI.sessionTimer.getCookie("_st");//current time + "S" + session time
    
    if(cookieValue == "") {
      sessionTime = null;
    } else {
      var timeToken = cookieValue.split("S");
      
      var serverTime = parseInt(timeToken[0]);
      var serverSessionTime = parseInt(timeToken[1]);
      
      var sessionTimeout = serverTime + serverSessionTime;
      
      //UTC 기반 수정
      var tmLoc = new Date();
      var clientTime = Math.floor((tmLoc.getTime() + tmLoc.getTimezoneOffset() * 60000) / 1000);
      var isInKorea = tmLoc.getTimezoneOffset() === -540 ? true : false; // 접근한 나라가 한국인지 판단 
      var gapTime = 0;
      //2016.12 offset값 측정 시점의 offset 값과 gapTime 계산시점의 offset 값의 차이 보정. 
      if((serverTime - clientTime + exportalUI.sessionTimer.serverOffset) > 0) {
        gapTime = serverSessionTime;
      } else {
        gapTime = sessionTimeout - clientTime + exportalUI.sessionTimer.serverOffset;
      }
      //var gapTime = sessionTimeout - clientTime + exportalUI.sessionTimer.serverOffset;
//      console.log("serverTime::" + serverTime);
//      console.log("serverSessionTime::" + serverSessionTime);
//      console.log("sessionTimeout::" + sessionTimeout);
//      console.log("clientTime::" + clientTime);
//      console.log("gapTime::" + gapTime);
      if(gapTime < 0) {
    	  sessionTime = exportalUI.sessionTimer.getSessionTime();	
          exportalUI.sessionTimer.stop();	
          if(exportalUI.sessionTimer.sessionTimeoutHandler) {	
          		
          	// 외국에서 접근시 sessiontimeout 제거 	
          	if (isInKorea) { 	
          		exportalUI.sessionTimer.sessionTimeoutHandler(sessionTime);	
          	}	
          }	
        } else if(gapTime < exportalUI.sessionTimer.sessionTimeoutNotifyTime) {	
            sessionTime = exportalUI.sessionTimer.getSessionTime(gapTime);	
          	
            if(exportalUI.sessionTimer.sessionTimeoutNotifyHandler) {	
              exportalUI.sessionTimer.sessionTimeoutNotifyHandler(sessionTime);	
            }	
          	
        } else {	
          sessionTime = exportalUI.sessionTimer.getSessionTime(gapTime);
      }
    }

    if(exportalUI.sessionTimer.sessionTimeHandler) {
      exportalUI.sessionTimer.sessionTimeHandler(sessionTime);
    }

    if(exportalUI.sessionTimer.isRun == true) {
      window.setTimeout(exportalUI.sessionTimer.run, 1000);
    }
  }	
  , getSessionTime : function(gapTime) {	
      var tmLoc = new Date();	
      tmLoc.setHours(0);	
      tmLoc.setMinutes(0);	
      tmLoc.setSeconds(gapTime);	
      	
      return tmLoc;
  }
  , stop : function() {
    exportalUI.sessionTimer.isRun = false;
  }
  , getCookie : function(cname) {
    var name = cname + "=";
    var ca = document.cookie.split(';');
    for(var i = 0; i < ca.length; i++) {
      var c = ca[i];
      while(c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if(c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return "";
  }
  , twoChar : function(t) {
    var st = (t < 1 || isNaN( t ) ? "00" : (t < 10 ? "0" + t : "" + t));
    return st;
  }
};

exportalUI.tip = function(poPosition, psClasses) {
  this.m_position = poPosition;
  this.m_classes = psClasses;
  
  if(!this.m_classes) {
    this.m_classes = "qtip-dark";
  }
  
  this.add = function(poTarget, psMsg, pbAddImage, pImagePosition) {
    if(!poTarget) {
      return;
    }
    
    if(pbAddImage == true) {
      if(pImagePosition == "left") {
        poTarget.after("<div class='ep-tip-left ep-tip-obj' title='"+ psMsg +"'></div>");
      } else {
        poTarget.after("<div class='ep-tip ep-tip-obj' title='"+ psMsg +"'></div>");
      }
    } else {
      poTarget.addClass("ep-tip-obj");
      poTarget.attr("title", psMsg);
    }
  };

  this.build = function() {
    this.buildTarget(".ep-tip-obj");
  };
  
  this.buildTarget = function(poTarget) {
    var l_classes = this.m_classes;
    var l_position = this.m_position;
    
    if(poTarget) {
      $(poTarget).each(function() {
        var tipObj = $(this);
        var tipContent = tipObj.attr("title");
        
        if(!tipContent) {
          tipContent = tipObj.attr("oldtitle");
        }
          
        tipObj.qtip({
            style: { 
              classes: l_classes
            },
            content: tipContent,
            position: l_position
        });
      });
    }
  };
}


exportalUI.combobox = function(psId, pnItemSize) {
  var id = psId;
  var selectboxOuterId = id + "_select_box_outer";
  var selectWrapperId = id + "_select_wrapper"; 
  var btnwrapper = id + "_select_btn_wrapper";
  var btnwrapperSpan = id + "_select_btn_wrapper_span";
  var itemListId = id + "_item_list"
  var viewArea = id + "_selected_item_view";
  var viewLabel = id + "_label";
  var scrollWrapper = id + "_item_scroll_wrapper";
  
  var ITEM_HEIGHT = 20;
  
  var existObj = $("#" + selectboxOuterId);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + selectWrapperId);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + btnwrapper);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + btnwrapperSpan);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + itemListId);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + viewArea);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + viewLabel);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  existObj = $("#" + scrollWrapper);
  if($(existObj).length > 0) {
  $(existObj).remove();
  }
  
  var rowSize = -1;
  
  if($.isNumeric(pnItemSize) == true) {
    rowSize = parseInt(pnItemSize);
  }
  
  if(rowSize == 0) {
    rowSize = -1;
  }
  
  this.setValue = function(psVal) {
    $("#" + itemListId).find("div").each(function() {
      if($(this).attr("data-item") == String(psVal)) {
        changeValue($(this));
        return false;
      }
    });
  };
  
  this.getValue = function() {
    var obj = getSelect();
    return $(obj).val();
  };
  
  this.hide = function() {
  $("#" + itemListId).hide();
  };
  
  function toggle() {
  var scrollPos = 0;
  
    if($("#" + itemListId).is(":hidden") == true) {
      var pos = $("#" + selectboxOuterId).offset();
      var left = pos.left;
      var top = pos.top + ITEM_HEIGHT;
      
      var items = $("#" + itemListId);
      
      var itemHeight = $(items).height();
      if((top + itemHeight) >= $(window).height()) {
      if((top - itemHeight - ITEM_HEIGHT) > 0) {
        top = top - itemHeight - ITEM_HEIGHT;
      }
      }
      
      $(items).css("left", left + "px");
      $(items).css("top", top + "px");
      
      var itemIdx = 0;
      var selectedItem = $("#" + itemListId + " > div").each(function(idx) {
        if($(this).hasClass("ep-svy-selected-item") == true) {
          itemIdx = idx;
          return false;
        }
      });
      
      scrollPos = itemIdx * ITEM_HEIGHT;
    }
    
    $("#" + itemListId).slideToggle(10, function() { $(this).scrollTop(scrollPos); });
  }
  
  function getLabel() {
    return $("#" + viewLabel);
  }
  
  function getSelect() {
    return $("#" + id);
  }
  
  function changeValue(poObj) {
    var selectedVal = $(poObj).attr("data-item");
    var obj = getSelect();
    
    if($(obj).val() != selectedVal) {
      $(obj).val(selectedVal);
      $(getLabel()).text($(poObj).text());
      
      $(".ep-svy-selected-item", "#" + itemListId).removeClass("ep-svy-selected-item");
      $(poObj).addClass("ep-svy-selected-item");
      
      getSelect().trigger("change");
    }
  }
  
  function getScrollBarWidth() {
    var inner = document.createElement('p');
    inner.style.width = "100%";
    inner.style.height = "200px";

    var outer = document.createElement('div');
    outer.style.position = "absolute";
    outer.style.top = "0px";
    outer.style.left = "0px";
    outer.style.visibility = "hidden";
    outer.style.width = "200px";
    outer.style.height = "150px";
    outer.style.overflow = "hidden";
    outer.appendChild (inner);

    document.body.appendChild (outer);
    var w1 = inner.offsetWidth;
    outer.style.overflow = 'scroll';
    var w2 = inner.offsetWidth;
    if (w1 == w2) w2 = outer.clientWidth;

    document.body.removeChild (outer);

    return (w1 - w2);
  };
  
  var width = $("#" + id).css("width");
  width = parseInt(width);
  
  $("#" + id).hide();
  
  jQuery("<div/>", {
    id : selectboxOuterId
  }).width(width).insertAfter("#" + id);
  
  jQuery("<div/>", {
    id : selectWrapperId,
    "class" : "ep-svy-select-wrap"
  }).appendTo("#" + selectboxOuterId)
  .click(function() {
    toggle();
  })
  .contextmenu(function() {
    return false;
  });
  
  jQuery("<div/>", {
    id : viewArea,
    "class" : "ep-svy-select-view"
  }).appendTo("#" + selectWrapperId);
  
  jQuery("<input/>", {
    id : id,
    type: "hidden"
  }).appendTo("#" + viewArea);
  
  jQuery("<span/>", {
    id : viewLabel
  }).appendTo("#" + viewArea);
  
  jQuery("<div/>", {
    id : btnwrapper,
    "class" : "ep-svy-select-btn"
  }).appendTo("#" + selectWrapperId);
  
  jQuery("<span/>", {
    id : btnwrapperSpan,
    "class" : "ep-svy-arrow"
  }).appendTo("#" + btnwrapper);
  
  var overflowY = "";
  if(rowSize > 0) {
    overflowY = "scroll";
  }
  
  var listWidth = width;
  if(rowSize > 0) {
    listWidth = listWidth - getScrollBarWidth();
  }

  jQuery("<div/>", {
    id : itemListId,
    "class" : "ep-svy-select-item-wrap"
  }).width(width)
  .css("overflow-y", overflowY)
  .zIndex(2000)
  .appendTo(document.body).hide();
  
  $(document).mouseup(function (e) {
  var container = $("#" + itemListId);
  
  var target = e.target;
  
  if (!$(target).closest(container).length 
      && (target != $('html').get(0)) 
      && (target != $("#" + viewArea).get(0))
      && (target != $("#" + btnwrapper).get(0))
      && (target != $("#" + btnwrapperSpan).get(0))
      && (target != $("#" + viewLabel).get(0))) {
    container.hide();
  }
  
  e.stopPropagation();
  e.preventDefault();
  return false;
  });
  
  $("#" + id + " option").each(function() {
    var value = $(this).val();
    var txt = $(this).text();
    
    var selectClass = "";
    if($(this).is(":selected")) {
      selectClass = "ep-svy-selected-item";
      $(getSelect()).val(value);
      $(getLabel()).text(txt);
    }
    
    jQuery("<div />", {
      "data-item" : value,
      "class" : selectClass
    }).text(txt).width(listWidth).appendTo("#" + itemListId)
    .click(function() {
      toggle();
      changeValue(this);
    });
  });

  if(rowSize > 0) {
    var itemHeight = $(".ep-svy-select-item-wrap div").first().height();
    if($.isNumeric(itemHeight) == false) {
      itemHeight = 20;
    }
    
    itemHeight = itemHeight * rowSize;
    
    $("#" + itemListId).height(itemHeight);
  }
  
  return this;
};
