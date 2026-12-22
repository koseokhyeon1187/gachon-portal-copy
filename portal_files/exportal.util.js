jQuery(function($){
	$.datepicker.regional['ko'] = {
			closeText: '닫기'
          , prevText: '이전달'
          , nextText: '다음달'
          , currentText: '오늘'
          , monthNames: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월']
	      , monthNamesShort: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월']
	      , dayNames: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일']
	      , dayNamesShort: ['일', '월', '화', '수', '목', '금', '토']
	      , dayNamesMin: ['일', '월', '화', '수', '목', '금', '토']
	      , weekHeader: '주'
          , dateFormat: 'yy-mm-dd'
          , firstDay: 0
          , isRTL: false
          , showMonthAfterYear: true
          , yearSuffix: '년'};
	
	$.datepicker.setDefaults($.datepicker.regional['ko']);
});

var exportalUtil = {};

exportalUtil.openDialog = function(psTitle, psCtnt, poButton1, poButton2, poButton3) {
  var vaBtns = {};
  if(poButton1) {
    vaBtns[poButton1.txt] = poButton1.func;
  } else {
  vaBtns["확인"] = function() {
      $(this).dialog("close");
  };
  }
  if(poButton2) {
    vaBtns[poButton2.txt] = poButton2.func;
  }
  if(poButton3) {
    vaBtns[poButton3.txt] = poButton3.func;
  }
  $("<div><p>" + psCtnt + "</p></div>").dialog({
    autoOpen: true,
    title: psTitle,
    modal:true,
    buttons:vaBtns,
    resizable: false,
    dialogClass:"bc-s-simpledlg"
  });
};

exportalUtil.createDatepicker = function(dpName, dpIndex) {
  var moDateOpt = {
    changeMonth: true
  , changeYear: true
  , showOn: "focus" // focus, button, both
  , showAnim: "blind" // blind, clip, drop, explode, fold, puff, slide, scale, size, pulsate, bounce, highlight, shake, transfer
  , showOptions: {direction: 'horizontal'}
  , showButtonPanel: true
  , duration: 50
  , onSelect: function () {
      $("#ui-datepicker-div").css("display", "none");
    }
  };
  
  if(dpIndex) {
    moDateOpt["beforeShow"] = function(input) {
      $(input).dialog("widget").css({
        "position": "relative"
      , "z-index": dpIndex
      });
    };
  }
  
  if(typeof moHoliday != 'undefined') {
    moDateOpt["beforeShowDay"] = function(poDate) {
      var vYear = poDate.getFullYear();
      var vMonth = poDate.getMonth() + 1;
      var vDate = poDate.getDate();
      
      var voRet = [];
      voRet[0] = true;
      voRet[1] = "";
      voRet[2] = "";
      
      for(var vnIdx in moHoliday) {
        var voHoliday = moHoliday[vnIdx];
        if(voHoliday.year > vYear
          || (voHoliday.year == vYear && voHoliday.month > vMonth)
          || (voHoliday.year == vYear && voHoliday.month > vMonth && voHoliday.date > vDate)) {
          break;
        }
        if(voHoliday.year == vYear && voHoliday.month == vMonth && voHoliday.date == vDate) {
          if(voRet[2] != "") {
            voRet[2] = voRet[2] + "\n" + voHoliday.desc;
          } else {
            voRet[2] = voHoliday.desc;
          }
          
          if(voHoliday.type && voRet[1] != "ep-s-holiday") {
            if(voHoliday.type.match("^holi")) {
              voRet[1] = "ep-s-holiday";
            } else if(voHoliday.type.match("^anni")) {
              voRet[1] = "ep-s-anniversary";
            }
          } else {
            voRet[1] = "ep-s-holiday";
          }
        }
      }
      
      switch(poDate.getDay()) {
      case 0:
    	  voRet[1] = voRet[1] + " ep-s-sunday";
    	  break;
      case 6:
    	  voRet[1] = voRet[1] + " ep-s-saturday";
    	  break;
      }
      
      return voRet;
    };
  }
  $("#" + dpName).datepicker(moDateOpt);
  $("#" + dpName).mask("9999-99-99");
};

exportalUtil.createTimepicker = function(dpName, options) {
  var opt = { "timeFormat" : "H:i" };
  
  if(options != null && options != "undefined") {
    for(var m in options) {
      opt[m] = options[m];
    }  
  }
  
  $("#"+dpName).timepicker(opt);
  $("#"+dpName).mask("99:99");
};

exportalUtil.compareDate = function(startDateId, endDateId) {
  if(!startDateId || !endDateId) {
    return false;
  }
  
  var currentStartDate = $("#" + startDateId).datepicker("getDate");
  var currentEndDate = $("#" + endDateId).datepicker("getDate");
  
  if(currentStartDate > currentEndDate) {
    return false;
  } 
  
  return true;
};

exportalUtil.fillChar = function(str, fillstr, len) {
  var val = new Array(len + 1).join( fillstr );
  
  str = val + str;
  
  return str.substring(str.length - len, str.length);
}

exportalUtil.getChartNumTick = function(poJsonObj) {
  //format
  var format = "formatString";
  //tick 갯수
  var numTicks = "numberTicks";
  //tick 리스트
  var ticks = "ticks";
  //tick interval
  var tickInterval = "tickInterval";
  
  var maxTick = 5;
  
  var tickInfo = {};
  tickInfo[format] = "%d";
  tickInfo[numTicks] = maxTick;
  tickInfo[tickInterval] = 1;
  
  var tickList = [];
  for(var i = 0 ; i <= maxTick ; i++) {
	  tickList[i] = i;
  }
  tickInfo[ticks] = tickList;
  
  if(poJsonObj == null || poJsonObj.length == 0) {
	  return tickInfo;
  }
  
  var max = 0;
  var len = poJsonObj.length;
  for(var i = 0 ; i < len ; i++) {
	var data = poJsonObj[i];
	if(typeof data == 'object') {
	  data = data[1];
	}
	
    var cnt = parseInt(data);
	
    if(cnt > max) {
      max = cnt;
    }
  }
  
  if(max < maxTick) {
    return tickInfo;
  }
  
  maxTick = 10;
  var interval = Math.ceil(max / maxTick);
  
  if(interval < 1) {
	  interval = 1;
  }
  
  if(interval >= 10) {
    var strInterval = interval.toString();
    var startVal = parseInt(strInterval.charAt(0));
    
    var isMult = true;
    if(startVal != 1) {

      if(startVal < 5) {
    	startVal = "5";
      } else if(startVal < 9) {
        startVal = "10";  
      }
    	
      isMult = false;
    }
    
    for(var i = 0 ; i < strInterval.length - 1 ; i++) {
    	startVal += "0";
    }
    
    interval = parseInt(startVal);
    
    if(isMult == true) {
      var secondVal = strInterval.charAt(1);
      if(secondVal > 0) {
        interval = interval * 2;
      }	
    }
    
    tickInfo[tickInterval] = interval;
  }
  
  //ticks 리스트 갯수
  var tickListSize = max / interval;
  
  var divRem = max % maxTick;
  if(divRem > 0) {
    tickListSize += 1;
  }
  
  tickInfo[numTicks] = maxTick;
  
  var tickList = [];
  for(var i = 0 ; i <= maxTick + 1 ; i++) {
	  tickList[i] = i * interval;
  }
  tickInfo[ticks] = tickList;
  
  return tickInfo;
}

exportalUtil.maskNumber = function(psSelector) {
  $(document).on("keypress", psSelector, function(e) {
    var pattToken = /\d|\.|\-/;
    var str = String.fromCharCode(e.keyCode);
    var obj = $(this);
    var objVal = obj.val();
    
    if(!objVal) {  
      if(str == '.') {
        return false;
      }
    } else {
      if(str == '-') { //첫문자는 '-'로 시작 가능
        if(objVal.indexOf('-') == -1) {
          obj.val('-' + objVal);
        }

        return false;
      } else if(str == '.' && objVal.indexOf('.') > 0){ //'.' 하나 이상 불가
        return false;
      }
    }
    
    if((!objVal || objVal.charAt(objVal.length-1) == '.') && str == '.') {
      return false;
    }
    
    if(pattToken.test(str) == false) {
      return false;
    }
    
    obj.css("border-color", "");
  });
  
  $(document).on("blur", "input[data-kind='number']", function(e) {
    var patt = /^(-?\d*\.?\d*)(\d)$/;
    var obj = $(this);
    
    if(patt.test(obj.val()) == false) {
      obj.css("border-color", "red");
    } else {
      obj.css("border-color", "");
    }
  });
};

exportalUtil.stringify = function(obj) {
  if("JSON" in window) {
    return JSON.stringify(obj);
  }
 
  var t = typeof (obj);
  if(t != "object" || obj === null) {
    // simple data type
    if(t == "string") obj = '"' + obj + '"';
    return String(obj);
  } else {
    // recurse array or object
    var n, v, json = [], arr = (obj && obj.constructor == Array);

    for(n in obj) {
      v = obj[n];
      t = typeof(v);
      if(obj.hasOwnProperty(n)) {
          if(t == "string") {
              v = '"' + v + '"';
          } else if(t == "object" && v !== null){
              v = jQuery.stringify(v);
          }

          json.push((arr ? "" : '"' + n + '":') + String(v));
      }
    }

    return (arr ? "[" : "{") + String(json) + (arr ? "]" : "}");
  }
};