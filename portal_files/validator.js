/***********************************************************
 * AutoValidator
 *   Kim, Kang Seok (drkimks@tomatosystem.co.kr)
 *   yb2u (modify, yb2u@yb2u.com)
 *
 *   개정이력
 *   AutoValidation
 *   2002.11.26 version 1.1
 *   2003.01.08 version 1.2
 *   2003.01.23 version 1.3
 *   2003.01.29 version 1.4
 *   2003.02.06 version 1.5
 *   2003.03.06 version 1.6
 *   2003.05.28 version 1.6.1
 *   2004.03.22 rename AutoValidator 1.0
 *   2013.06.07 jquery object
 *
 *   Tomato System
 *
 ***********************************************************/

/***********************************************************
 * Usage
 *
 *   validator.autoValidate(JqueryObject);
 *
 *   <JavaScript>
 *   if(validator.autoValidate($("#tagId")) == false)
 *       return;
 *
 *   <Tags>
 *   title="이름" kind="number" notnull="true" minlength="4" maxlength="10"
 *
 *   <kind>
 *      text (default)
 *      number
 *      alphanumeric
 *      korean
 *      ascii
 *      alphabet
 *      date : sep="([.]|[/]|[-]|[\s]|[\,])?"
 *      year month day : group="SameName"
 *      ssn : sep="([-]|[\s])?"
 *      ssn1 ssn2 : group="SameName"
 *      email
 *      nohanmail
 *      url
 *
 *    <적용가능한 Tags>
 *    input (text/password)
 *    textarea
 *    select
 *
 ***********************************************************/

/***********************************************************
 * Configuration
 ***********************************************************/

//var isDebug = true;
var isDebug = false;
//var undefined = null;
var validator = {};

/***********************************************************/
validator.autoValidate = function(JQueryObject){
	var rtval = true;
	validator.errorMsg = "";
	
	JQueryObject.find('input[type=text],[type=password],textarea').each(function(){		
        var obj         = $(this);
        var value       = $.trim(obj.attr("value"));
        var kind        = obj.attr("kind");
        var group       = obj.attr("group");
        var notnull     = obj.attr("notnull");
        var minlength   = obj.attr("minlength");
        var maxlength   = obj.attr("maxlength");
     
        /******************************************
         * Not Null Check
         ******************************************/
        // 속성에 대한 Validation 체크 유무
        var blnCheckAttr = true;

        if(notnull == 'true' ){
            blnCheckAttr = true;

            if(value == ''){
                rtval = validator.alertError(obj, 'notnull');
            }
        }else if(minlength != '' && minlength > 0 ){
        	blnCheckAttr = true;
        }else{
            if(value == ''){
                blnCheckAttr = false;
            }else{
                blnCheckAttr = true;
            }
        }

        if(blnCheckAttr){
            /******************************************
             * Min Length Check
             ******************************************/
            if(minlength != ''){
                var length = validator.getByte(value);
                if(length < minlength){
                    rtval = validator.alertError(obj, 'minlength');
                }
            }

            /******************************************
             * Max Length Check
             ******************************************/
            if(maxlength != ''){
                var length = validator.getByte(value);
                if(length > maxlength){
                    rtval = validator.alertError(obj, 'maxlength');
                }
            }

            /******************************************
             * Kind Check
             *
             * Kind Type
             *   number
             *   alphanumeric
             *   alphabet
             *   korean (2 bytes)
             *   ascii
             *   date
             *   compareDate
             *   year month day
             *   email
             *   nohanmail
             *   ssn
             *   ssn1 ssn2
             *   url
             *
             ******************************************/
            
            if(kind == '' || kind == undefined || kind == null)
                return;

            // 숫자 입력태그인 경우
            if(kind == 'number'){
                if(validator.isNumber(value) == false){
                    rtval = validator.alertError(obj, 'number');
                }

            // 영문자+숫자 입력태그인 경우
            }else if(kind == 'alphanumeric'){
                if(validator.isAlphaNumeric(value) == false){
                    rtval = validator.alertError(obj, 'alphanumeric');
                }

            // 영문자 입력태그인 경우
            }else if(kind == 'alphabet'){
                if(validator.isAlphabet(value) == false){
                    rtval = validator.alertError(obj, 'alphabet');
                }

            // 한글(2 bytes) 입력태그인 경우
            }else if(kind == 'korean'){
                if(validator.isKorean(value) == false){
                    rtval = validator.alertError(obj, 'korean');
                }
                
             // 한글 + 영문자 입력태그인 경우
            }else if(kind == 'koreanalpha'){
                if(validator.isKoreanAlpha(value) == false){
                    rtval = validator.alertError(obj, 'koreanalpha');
                }
 
            // ASCII 문자만 입력받는 경우
            }else if(kind == 'ascii'){
                if(validator.isASCII(value) == false){
                    rtval = validator.alertError(obj, 'ascii');
                }

            // Email 입력 태그인 경우
            }else if(kind == 'email'){
                if(validator.isEmail(value) == false){
                    rtval = validator.alertError(obj, 'email');
                }

            // HanMail 체크
            }else if(kind == 'nohanmail'){
                if(validator.isEmail(value) == false){
                    rtval = validator.alertError(obj, 'email');
                }else if(validator.isHanMail(value)){
                    rtval = validator.alertError(obj, 'hanmail');
                }

            // 주민등록번호 (6+7) 입력태그인 경우
            }else if(kind == 'ssn'){
                if(validator.isSsn(obj, value, 1) == false){
                    rtval = validator.alertError(obj, 'ssn');
                }
            
           //URL 체크
            }else if(kind == 'url'){
            	if(validator.isUrlCheck(value) == false){
                    rtval = validator.alertError(obj, 'url');
                }
            
                
            /************************************
             * 날짜 입력 태그
             ************************************/

            // 날짜 입력 태그인 경우 (년+월+일)
            }else if(kind == 'date'){
                if(validator.isDate(obj, value, 1) == false){
                    rtval = validator.alertError(obj, 'date');
                }

            /**
             * 날짜 입력 Check
             *
             * 년도, 월, 일이 서로다른 입력태그로 입력되는 경우
             * 년도, 월, 일을 모두 받아서 날짜 검증
             * 이름에 다음과 같은 규칙이 반드시 있어야 한다.
             * 
             * kind="year"  name="strSomeFieldNameYear"  title="등록년도" notnull="true"
             * kind="month" name="strSomeFieldNameMonth" title="등록월"   notnull="true"
             * kind="day"   name="strSomeFieldNameDay"   title="등록일"   notnull="true"
             *
             * 총 5개 날짜까지 지원한다.
             */
     /*
            }else if(kind == 'year'){
                var dateValue = getDate(FormObject, group);

                if(validator.isDate(obj, dateValue, 3) == false){
                    rtval = validator.alertError(obj, 'date');
                }
            }else if(kind == 'month'){
                var dateValue = getDate(FormObject, group);

                if(validator.isDate(dateValue) == false){
                    rtval = validator.alertError(obj, 'date');
                }
            }else if(kind == 'day'){
                var dateValue = getDate(FormObject, group);

                if(validator.isDate(dateValue) == false){
                    rtval = validator.alertError(obj, 'date');
                }
    */
            /**
             * 주민등록번호 입력 Check
             *
             * 주민등록번호 앞뒤자리가 별도의 태그로 입력되는 경우
             * 명명규칙
             * kind="ssn1" group="SameName" title="주민등록번호", notnull="true"
             * kind="ssn2" group="SameName" title="주민등록번호", notnull="true"
             */
    /*
            }else if(kind == 'ssn1'){
                var ssnValue = getSsn(FormObject, group);

                if(validator.isSsn(obj, ssnValue, 2) == false){
                    rtval = validator.alertError(obj, 'ssn');
                }
    
            }else if(kind == 'ssn2'){
                var ssnValue = getSsn(FormObject, group);
                
                if(validator.isSsn(ssnValue) == false){
                    rtval = validator.alertError(obj, 'ssn');
                }
    */
            }else if(kind == 'phone'){
                if(validator.isPhoneNumber(value) == false)
                {
                    rtval = validator.alertError(obj, 'phone');
                }
            }else if(kind == 'nospecialchar') {
            	if(validator.isNotSpecialChar(value) == false ) {
            		rtval = validator.alertError(obj, 'nospecialchar');
            	}
            }
            
            
            /******************************************
             * Compare
             *
             *   <Compare_Attribute>
             *      eq : Equal
             *      ne : Not Equal
             *      gt : Great Then
             *      ge : Great/Equal
             *      lt : Less Then
             *      le : Less/Equal
             *
             *   <Tags>
             *   kind="number" (Compare_Attribute)="비교대상_name"
             ******************************************/

            var eq = obj.attr("eq");
            var ne = obj.attr("ne");
            var gt = obj.attr("gt");
            var ge = obj.attr("ge");
            var lt = obj.attr("lt");
            var le = obj.attr("le");

            if(eq == undefined || eq == null)  eq = '';
            if(ne == undefined || ne == null)  ne = '';
            if(gt == undefined || gt == null)  gt = '';
            if(ge == undefined || ge == null)  ge = '';
            if(lt == undefined || lt == null)  lt = '';
            if(le == undefined || le == null)  le = '';

            var comp2Name = '';

            if      (eq != '')  comp2Name = eq;
            else if(ne != '')  comp2Name = ne;
            else if(gt != '')  comp2Name = gt;
            else if(ge != '')  comp2Name = ge;
            else if(lt != '')  comp2Name = lt;
            else if(le != '')  comp2Name = le;

            var comp1Value;
            var comp2Value;
            var comp2Title;

            if(comp2Name != ''){
                comp2Title = JQueryObject.find("[name='"+comp2Name+"']").attr("title");

                if(kind == "number"){
                    comp1Value = parseInt(value);
                    comp2Value = parseInt(JQueryObject.find("[name='"+comp2Name+"']").attr("value"));
                }else{
                    comp1Value = value;
                    comp2Value = JQueryObject.find("[name='"+comp2Name+"']").attr("value");
                }
            }


            if(eq != ''){
                if(comp1Value != comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'eq');
                }
            }else if(ne != ''){
                if(comp1Value == comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'ne');
                }
            }else if(gt != ''){
                if(comp1Value <= comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'gt');
                }
            }else if(ge != ''){
                if(comp1Value < comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'ge');
                }
            }else if(lt != ''){
                if(comp1Value >= comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'lt');
                }
            }else if(le != ''){
                if(comp1Value > comp2Value){
                    rtval = validator.alertCompError(obj, comp2Title, 'le');
                }
            }
        }
    });
	
	if(rtval == false){
		alert(validator.errorMsg);
	}
	
	return rtval;
};



/******************************************************
 * 메시지 & 포커스 함수
 ******************************************************/
validator.alertError = function(obj, error){
    var title     = obj.attr("title");
    var minlength = obj.attr("minlength");
    var maxlength = obj.attr("maxlength");

/*    if      (error == 'notnull'     ) alert(title + '을(를) 입력하십시오.');
    else if(error == 'minlength'   ) alert(title + '을(를) ' + minlength + '자 이상 적어주세요.');
    else if(error == 'maxlength'   ) alert(title + '은(는) ' + maxlength + '자를 넘을 수 없습니다.');
    else if(error == 'number'      ) alert(title + '은(는) 숫자만 입력할 수 있습니다.');
    else if(error == 'alphanumeric') alert(title + '은(는) 알파벳과 숫자만 입력할 수 있습니다.');
    else if(error == 'alphabet'    ) alert(title + '은(는) 알파벳만 입력할 수 있습니다.');
    else if(error == 'korean'      ) alert(title + '은(는) 한글만 입력할 수 있습니다.');
    else if(error == 'ascii'       ) alert(title + '은(는) 한글을 입력할 수 없습니다.');
    else if(error == 'date'        ) alert(title + '은(는) 잘못된 날짜 입니다.');
    else if(error == 'email'       ) alert(title + '은(는) 잘못된 이메일 주소 입니다.');
    else if(error == 'hanmail'     ) alert(title + '에 hanmail.net은 사용하실 수 없습니다.');
    else if(error == 'ssn'         ) alert('잘못된 주민등록번호 입니다.');
    else if(error == 'phone'       ) alert(title + '은(는) 잘못된 전화번호 입니다.');
    else if(error == 'url'       ) alert(title + '은(는) 잘못된 URL 형식 입니다.');
    else                              alert('개발자님 ' + title + '의 유효성 검사중 문제가 발생했습니다.');
*/
    validator.errorMsg = "";
    
    if      (error == 'notnull'     ) validator.errorMsg+=(title + '을(를) 입력하십시오.\n');
    else if(error == 'minlength4'   ) validator.errorMsg+=(title + '을(를) 4 자 이상 적어주세요.\n');
    else if(error == 'minlength8'   ) validator.errorMsg+=(title + '을(를) 8 자 이상 적어주세요.\n');
    else if(error == 'blankInc'     ) validator.errorMsg+=(title + '에 공백이 포함될 수 없습니다.');
    else if(error == 'maxlength'   ) validator.errorMsg+=(title + '은(는) ' + maxlength + 'byte를 넘을 수 없습니다.\n');
    else if(error == 'number'      ) validator.errorMsg+=(title + '은(는) 숫자만 입력할 수 있습니다.\n');
    else if(error == 'juminInc'    ) validator.errorMsg+=(title + '에 생년월일은 포함될 수 없습니다.\n');
    else if(error == 'alphanumeric') validator.errorMsg+=(title + '은(는) 소문자 알파벳과 숫자만 입력할 수 있습니다.\n');
    else if(error == 'ALPHAnumeric') validator.errorMsg+=(title + '은(는) 알파벳과 숫자만 입력할 수 있습니다.\n');
    else if(error == 'alphabet'    ) validator.errorMsg+=(title + '은(는) 알파벳만 입력할 수 있습니다.\n');
    else if(error == 'korean'      ) validator.errorMsg+=(title + '은(는) 한글만 입력할 수 있습니다.\n');
    else if(error == 'phoneNoInc'      ) validator.errorMsg+=(title + '은(는) 휴대폰 번호를 포함 할 수 없습니다.\n');
    else if(error == '4CharsContinue'   ) validator.errorMsg+=(title + '은(는) 4 연속된 문자를 사용할수 없습니다.\n');
    else if(error == 'koreanalpha'      ) validator.errorMsg+=(title + '은(는) 한글과 알파벳만 입력할 수 있습니다.\n');
    else if(error == 'ascii'       ) validator.errorMsg+=(title + '은(는) 한글을 입력할 수 없습니다.\n');
    else if(error == 'date'        ) validator.errorMsg+=(title + '은(는) 잘못된 날짜 입니다.\n');
    else if(error == 'email'       ) validator.errorMsg+=(title + '은(는) 잘못된 이메일 주소 입니다.\n');
    else if(error == 'hanmail'     ) validator.errorMsg+=(title + '에 hanmail.net은 사용하실 수 없습니다.\n');
    else if(error == 'ssn'         ) validator.errorMsg+=('잘못된 주민등록번호 입니다.\n');
    else if(error == 'phone'       ) validator.errorMsg+=(title + '은(는) 잘못된 전화번호 입니다.\n');
    else if(error == 'url'       ) validator.errorMsg+=(title + '은(는) 잘못된 URL 형식 입니다.\n');
    else if(error == 'nospecialchar'       ) validator.errorMsg+=(title + '은(는) ( | & # \\ \' \"< > ) 특수문자는 입력하실 수 없습니다.\n');
    else                              validator.errorMsg+=('개발자님 ' + title + '의 유효성 검사중 문제가 발생했습니다.\n');

    obj.focus();

    return false;
};


validator.alertCompError = function(obj, comp2Title, error){
    var comp1Title = obj.attr("title");

    if      (error == 'eq') alert(comp1Title + '와(과) ' + comp2Title + '은(는) 같아야 합니다.'      );
    else if(error == 'ne') alert(comp1Title + '와(과) ' + comp2Title + '은(는) 같으면 안 됩니다.'   );
    else if(error == 'gt') alert(comp1Title + '은(는) ' + comp2Title + ' 보다 커야 합니다.'         );
    else if(error == 'ge') alert(comp1Title + '은(는) ' + comp2Title + ' 보다 크거나 같아야 합니다.');
    else if(error == 'lt') alert(comp1Title + '은(는) ' + comp2Title + ' 보다 작아야 합니다.'       );
    else if(error == 'le') alert(comp1Title + '은(는) ' + comp2Title + ' 보다 작거나 같아야 합니다.');
    else                    alert('개발자님 ' + comp1Title + '와(과) ' + comp2Title + '의 유효성 검사중 문제가 발생했습니다.');

    obj.focus();

    return false;
};



/******************************************************
 * 주민등록번호 체크 함수
 ******************************************************/
validator.isSsn = function(obj, value, fieldCount){
    var sep = obj.attr("sep");
    if(sep == undefined || sep == null){
        sep = "";
    }

    var pattern = /^([0-9][0-9][0-1][0-9][0-3][0-9])([-]|[\s])?([1-4][0-9][0-9][0-9][0-9][0-9][0-9])$/g;

    if(pattern.test(value)){
        var ssn1 = RegExp.$1;
        var ssn2 = RegExp.$3;

        if(fieldCount == 1){
            obj.attr("value", ssn1 + sep + ssn2);
        }

        return validator.checkSsn(ssn1, ssn2);
    }else{
        return false;
    }
};


/******************************************************
 * Email 체크 함수
 ******************************************************/
validator.isEmail = function(value){
    //var pattern = /^(\w+(?:\.\w+)*)@((?:\w+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i;
    //                 \w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*
    var pattern = /^[\w-]+([\\\.]+[\w-]*)?@([\w-]+\.)+[\w-]+$/i;
    return pattern.test(value);
    return true;
};


/******************************************************
 * Han Mail 체크 함수
 ******************************************************/
validator.isHanMail = function(value){
    var varDomain = value.substring(value.indexOf("@")+1).toLowerCase();
    if(varDomain == "hanmail.net") return true;
    return false;
};

/******************************************************
 * 최소 길이 체크 함수
 ******************************************************/
validator.isOverMinLen = function(value,len){
	
    var length = validator.getByte(value);
    if(length >= len) return true;
    return false;
    
};

/******************************************************
 * 소문자 체크 함수
 ******************************************************/
validator.isLowChar = function(value){
	
    var length = validator.getByte(value);
    if(length > 3) return true;
    return false;
    
};

/******************************************************
 * 핸드폰번호 포함 체크
 ******************************************************/
validator.isPhoneNoInc = function(value, phoneNo){
	var phoneArray = phoneNo.split('-')
	
	for(i=1;i<phoneArray.length;i++){
		if(value.indexOf(phoneArray[i]) != -1){
			return false;
		}
	}
    return true;
};

/******************************************************
 * 전화번호 체크 함수
 ******************************************************/
validator.isPhoneNumber = function(tel1,tel2,tel3){
    var varField = [tel1,tel2,tel3];
    if(varField.length < 2 || varField.length > 3)
    {
        return false;
    }
    for(var i = 0; i < varField.length; i++)
    {
        if(validator.isNumber(varField[i]) == false){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 전화번호 체크 함수2
 ******************************************************/
validator.isPhoneNumber2 = function(value){
    var varField = value.split("-");
    for(var i = 0; i < varField.length; i++)
    {
        if(validator.isNumber(varField[i]) == false){
            return false;
        }
    }
    return true;
};


/******************************************************
 * 날짜 체크 함수
 ******************************************************/
validator.isDate = function(obj, value, fieldcount){
    var sep = obj.attr("sep");
    if(sep == undefined || sep == null){
        sep = "";
    }

    var pattern = /^([1-2][0-9][0-9][0-9])([.]|[/]|[-]|[\s]|[\,])?([0-1][0-9]|[1-9])([.]|[/]|[-]|[\s]|[\,])?([0-3][0-9]|[1-9])$/g;

    if(pattern.test(value)){
        var year  = RegExp.$1;
        var month = RegExp.$3;
        var day   = RegExp.$5;

        if(fieldcount == 1){
            var printMonth;
            var printDay;

            if(month.length == 1)  printMonth = "0" + month;
            else                    printMonth = month;

            if(day.length   == 1)  printDay   = "0" + day;
            else                    printDay   = day;

            obj.attr("value", year + sep + printMonth + sep + printDay);
        }

        return validator.checkDate(year, month, day);
    }else{
        return false;
    }
};


/******************************************************
 * 길이 체크 함수
 ******************************************************/
validator.getLength = function(value){
    var length = 0;
    var i = 0;
    while(true){  
        var ch = escape(value.charAt(i++));
        if( ch == "" || ch == null ){
            break;
        }
        length  += validator.strCharByte(ch);
    }
    return length;
};

/******************************************************
 * 길이 체크 함수
 ******************************************************/
validator.isJuminInc = function(value, jumin){
    if(value.indexOf(jumin) != -1){
    	return false;
    }
    return true;
    
};

/******************************************************
 * 한문자가 1 byte인지 2 bytes인지 체크하는 함수
 ******************************************************/
validator.strCharByte = function(ch){
	if(ch == null || ch.length == 0){
		return 0;
	}

	var charCode = ch.charCodeAt(0);
	if(charCode <= 0x00007F){
		return 1;
	}else if(charCode <= 0x0007FF){
		return 2;
	}else if(charCode <= 0x00FFFF){
		return 3;
    }else{
		return 4;
	}
};


/******************************************************
 * 숫자 check 함수
 ******************************************************/
validator.isNumber = function(value){
    for(var i=0; i < value.length; i++){
        if(!('0' <= value.charAt(i) && value.charAt(i) <= '9') && value.charAt(i) != '.'){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 알파벳 check 함수
 ******************************************************/
validator.isAlphabet = function(value){
    for(var i = 0; i < value.length; i++){
        temp = value.substring(i, i+1);
        if(value.indexOf(temp) == -1){ 
            return false; 
        }else if(!(('a' <= temp && temp < 'z') ||
                     ('A' <= temp && temp < 'Z') ||
                     (' ' == temp))){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 알파벳 + 숫자 + 확장문자(-, _) check 함수
 ******************************************************/
/*
validator.isExtChar = function(value){
    var extchar = '-_';
    extchar.charAt(i)

    for(var i = 0; i < value.length; i++){
        temp = value.substring(i, i+1);
        if(value.indexOf(temp) == -1){ 
            return false; 
        }else if(!(('a' <= temp && temp < 'z') ||
                     ('A' <= temp && temp < 'Z') ||
                     (' ' == temp))){
            return false;
        }
    }
    return true;
}   ;
*/

/******************************************************
 * 사용자 지정 check 함수
 ******************************************************/
validator.isPatternCheck = function(str, pattern){

	//var pattern = /([^A-Za-z"_""."])/g;
	//validator.isPatternCheck("id", /([^A-Za-z"_""."])/g, "wrong")

    if(pattern.test(str)){
    	return true;
    }else{
        return false;
    }
};

/******************************************************
 * URL 형식인지 Check
 ******************************************************/
validator.isUrlCheck = function(value){
	var pattern = /^(file|gopher|news|nntp|telnet|https?|ftps?|sftp:\/\/)/;
	if(pattern.test(value)){
		return true;
	}else{
		return false;
	}
};


/******************************************************
 * 아스키문자로만 구성되어 있는지 Check
 ******************************************************/
validator.isASCII = function(value){
    if(value.length == 0){
        return false;
    }

    for(var i = 0; i < value.length; i++ ){
        // blank : 32
        // ~ : 126
        if(' ' > value.charAt(i) || value.charAt(i) > '~'){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 아스키문자로만 구성되어 있는지 Check
 ******************************************************/
validator.isBlank = function(value){
   

    for(var i = 0; i < value.length; i++ ){
        // blank : 32
        // ~ : 126
        if(' ' == value.charAt(i)){
            return false;
        }
    }
    return true;
};


/******************************************************
 * 알파벳(소문자)과 숫자로 구성되어 있는지 Check
 ******************************************************/
validator.isAlphaNumeric = function(value){
    if(value.length == 0){
        return false;
    }

    for(var i = 0; i < value.length; i++ ){
        if(!(('a' <= value.charAt(i) && value.charAt(i) <= 'z') ||
              ('0' <= value.charAt(i) && value.charAt(i) <= '9') ||
              (' ' == value.charAt(i)) )){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 알파벳(대문자 포함)과 숫자로 구성되어 있는지 Check
 ******************************************************/
validator.isALPHANumeric = function(value){
    if(value.length == 0){
        return false;
    }

    for(var i = 0; i < value.length; i++ ){
        if(!(('a' <= value.charAt(i) && value.charAt(i) <= 'z') ||
        	  ('A' <= value.charAt(i) && value.charAt(i) <= 'Z') ||
              ('0' <= value.charAt(i) && value.charAt(i) <= '9') ||
              (' ' == value.charAt(i)) )){
            return false;
        }
    }
    return true;
};

/******************************************************
 * 한글(2byte)인지 Check
 ******************************************************/
validator.isKorean = function(value){
    var i = 0;
    while(true){
        var varCh = value.charAt(i++);
        if( varCh == "" || varCh == null ){
            break;
        }else if(varCh == ' '){
            continue;
        }else{
            var ch = escape(varCh);
            if(ch.substring(0, 2) == "%u"){
                if(ch.substring(2, 4) == "00"){
                    return false;
                }
            }else if(ch.substring(0, 1) == "%"){
                if(parseInt(ch.substring(1, 3), 16) <= 127){
                    return false;
                }
            }else{
                return false;
            }
        }
    }
    return true;
};

/******************************************************
 * 한글 + 알파벳 혹은 영문 Check
 ******************************************************/
validator.isKoreanAlpha = function(value){
	if(value == null){
		return false;
	}
	
	var c = '';
	for( var i = 0; i < value.length; i++){
		c = value.charCodeAt(i);
		
		if(c == 32){
			continue;
		}
		
		if( !((0xAC00 <= c && c <= 0xD7A3) || (0x3131 <= c && c <= 0x318E)) && !((0x61 <= c && c <= 0x7A) || (0x41 <= c && c <= 0x5A))){
			return false;
		}
	}
	
	return true;
};


/******************************************************
 * 4번연속된 문자 check
 ******************************************************/
validator.is4CharsContinue = function(value){
	var reg = /(\w)\1\1\1/;
	if(reg.test(value)){
		return false;
	}
	return true;
	
};



/******************************************************
 * 특수문자열이 포함이 안된 문자열
 ******************************************************/
validator.isNotSpecialChar = function(value){
	if(value == null){
		return false;
	}
	
	var reg = /[\|\&\#\\\'\<\>'"]/gi;
	
	if(reg.test(value) == true) {
		return false;
	}
	
	return true;
};

/******************************************************
 * 주민등록번호 Check 함수
 ******************************************************/
validator.checkSsn = function(first, last){

    var a1 = first.substring(0, 1);
    var a2 = first.substring(1, 2);
    var a3 = first.substring(2, 3);
    var a4 = first.substring(3, 4);
    var a5 = first.substring(4, 5);
    var a6 = first.substring(5, 6);
    var check_digit = a1 * 2 + a2 * 3 + a3 * 4 + a4 * 5 + a5 * 6 + a6 * 7;
    var b1 = last.substring(0, 1);
    var b2 = last.substring(1, 2);
    var b3 = last.substring(2, 3);
    var b4 = last.substring(3, 4);
    var b5 = last.substring(4, 5);
    var b6 = last.substring(5, 6);
    var b7 = last.substring(6, 7);
    check_digit = check_digit + b1 * 8 + b2 * 9 + b3 * 2 + b4 * 3 + b5 * 4 + b6 * 5;

    check_digit = check_digit % 11;
    check_digit = 11 - check_digit;
    check_digit = check_digit % 10;

    if(check_digit != b7){
        return false;
    }
    return true;
};

/******************************************************
 * 날짜 Check 함수
 ******************************************************/
validator.checkDate = function(year, month, day){

    if(validator.checkYear(year) == false){
        return false;
    }

    if(validator.checkMonth(month) == false){
        return false;
    }

    if(validator.checkDay(day) == false){
        return false;
    }

    var varYear  = Number(year);
    var varMonth = Number(month);
    var varDay   = Number(day);

    if(varDay > validator.daysInMonth[varMonth]){
        return false;
    }

    if(varMonth == 2 && varDay > validator.daysInFebrary(varYear)){
        return false;
    }

    return true;
};

validator.checkYear = function(year){
    if(year == ''){
        return false;
    }
    if(validator.isNumber(year) == false){
        return false;
    }
    var varYear = Number(year);
    if(varYear < 1889 || varYear > 2100){
        return false;
    }
    return true;
};

validator.checkMonth = function(month){
    if(month == ''){
        return false;
    }
    if(validator.isNumber(month) == false){
        return false;
    }
    var varMonth = Number(month);
    if(varMonth < 1 || varMonth > 12){
        return false;
    }
    return true;
};

validator.checkDay = function(day){
    if(day == ''){
        return false;
    }
    if(validator.isNumber(day) == false){
        return false;
    }
    var varDay = Number(day);
    if(varDay < 1 || varDay > 31){
        return false;
    }
    return true;
};

validator.daysInMonth = new Array(13);
validator.daysInMonth[1]  = 31;
validator.daysInMonth[2]  = 29;
validator.daysInMonth[3]  = 31;
validator.daysInMonth[4]  = 30;
validator.daysInMonth[5]  = 31;
validator.daysInMonth[6]  = 30;
validator.daysInMonth[7]  = 31;
validator.daysInMonth[8]  = 31;
validator.daysInMonth[9]  = 30;
validator.daysInMonth[10] = 31;
validator.daysInMonth[11] = 30;
validator.daysInMonth[12] = 31;

validator.daysInFebrary = function(year){ 
    return (year % 4 == 0 && (!(year % 100 == 0) || (year % 400 == 0)) ? 29 : 28); 
};

/******************************************************
 * 주민등록번호의 앞6자리와 뒤7자리가 다른 필드일때, 하나로 합친 ssn 필드 생성
 ******************************************************/
/*
function getSsn(FormObject, groupValue){
    var varLength = FormObject.elements.length;
    var ssn1Value = "";
    var ssn2Value = "";

    for(var i = 0; i < varLength; i++){
        var obj   = FormObject.elements[i];
        var value = obj.value;
        var kind  = obj.kind;
        var group = obj.group;
        
        if(group == groupValue){
            if      (kind == "ssn1")  ssn1Value = value;
            else if(kind == "ssn2")  ssn2Value = value;

            if(!(ssn1Value == "" || ssn2Value == "")){
                return ssn1Value + ssn2Value;
            }
        }
    }

    return "";
};
*/

/******************************************************
 * 날짜의 연, 월, 일이 각각 다른 필드일때, 하나로 합친 date 필드 생성
 ******************************************************/
/*
function getDate(FormObject, groupValue){
    var varLength = FormObject.elements.length;
    var yearValue  = "";
    var monthValue = "";
    var dayValue   = "";

    for(var i = 0; i < varLength; i++){
        var obj   = FormObject.elements[i];
        var value = obj.value;
        var kind  = obj.kind;
        var group = obj.group;
        
        if(group == groupValue){
            if      (kind == "year" )  yearValue  = value;
            else if(kind == "month")  monthValue = value;
            else if(kind == "day"  )  dayValue   = value;

            if(!(yearValue == "" || monthValue == "" || dayValue == "")){
                return yearValue + monthValue + dayValue;
            }
        }
    }

    return "";
};
*/
/******************************************************
 * 날짜 비교 (obj1은 obj2보다 항상 이른 날짜가 들어가게 하는 체크)
 ******************************************************/
validator.compareDate = function(obj1, obj2){
    var varReturn = false;

    if(validator.isDate(obj1, obj1.attr("value"), 1) && validator.isDate(obj2, obj2.attr("value"), 1)){


        var sep1 = obj1.attr("sep");
        var sep2 = obj2.attr("sep");

        var varField1 = "";
        var varField2 = "";

        if(sep1 == undefined || sep1 == ""  || sep1 == null){
            varField1 = obj1.attr("value").substring(0,4)+obj1.attr("value").substring(4,6)+obj1.attr("value").substring(6);
        }else{
            var varObj1 = obj1.attr("value").split(sep1);

            varField1 = varObj1[0]+varObj1[1]+varObj1[2];
        }

        if(sep2 == undefined || sep2 == "" || sep2 == null){
            varField2 = obj2.attr("value").substring(0,4)+obj2.attr("value").substring(4,6)+obj2.attr("value").substring(6);
        }else{
            var varObj2 = obj2.attr("value").split(sep2);

            varField2 = varObj2[0]+varObj2[1]+varObj2[2];
        }

        if(Number(varField1) <= Number(varField2)){
            varReturn = true;
        }

    }
    return varReturn;
};


/**
 * 바이트 체크 
 */
validator.getByte = function(str){
	if(str == null || str.length == 0){
      return 0;
    }
    var size = 0;

    for(var i = 0; i < str.length; i++){
      size += validator.getCharByte(str.charAt(i));
    }
    return size;
};

validator.getCharByte = function(ch){
	if(ch == null || ch.length == 0){
		return 0;
	}

	var charCode = ch.charCodeAt(0);
	if(charCode <= 0x00007F){
		return 1;
	}else if(charCode <= 0x0007FF){
		return 2;
	}else if(charCode <= 0x00FFFF){
		return 3;
    }else{
		return 4;
	}
};