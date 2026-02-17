//Eenter key 방지 함수
function enterBrakey(e) { 
    if(e.keyCode==13 && e.srcElement.type != "textarea") return false; 
}

//스크롤 내릴 시 header 효과
$(window).scroll(function(){
    var scroll_bar = $(this).scrollTop();
    if(scroll_bar > 0) {
        $("header nav").addClass("down");
        $(".scroll-move").fadeIn(300);
    } else {
        $("header nav").removeClass("down");
        $(".scroll-move").fadeOut(300);
    }
});

//스크롤 이동 버튼
$(".scroll-move").on("click", "span", function(){
    if($(this).hasClass("top")) {
        $("html,body").animate({
            scrollTop: 0 
        }, 300);
    } else if($(this).hasClass("down")) {
        $("html,body").animate({
            scrollTop: $(document).height() 
        }, 300);
    }
});

//메뉴 - 열기
$("header").on("click", ".menu", function(){
    $(".menu-wrap").fadeIn(300);
    $(".menu-box").animate({right: "0"}, 300);
});

//메뉴 - 닫기
$(".menu-box .close, .menu-back").on("click", function(){
    $(".menu-wrap").fadeOut(300);
    $(".menu-box").animate({right: "-100%"}, 300);
});

//공통 에러 닫기
$(".error-box span").on("click", function(){
    $(".error-wrap").slideUp(300);
});

//구장 이미지 확대 - 열기
$(".field_img").on("click", "img", function(){
    var img_url = $(this).attr("src");
    $(".img-modal img").attr("src", img_url);
    $(".img-modal").fadeIn(300);
    $(".img-modal div").slideDown(300);
});

//구장 이미지 확대 - 닫기
$(".img-modal").on("click", "span", function(){
    $(".img-modal").fadeOut(300);
    $(".img-modal div").slideUp(300);
});

//아코디언
$(".acco-box").on("click", "h3", function() {
    if($(".acco-box").hasClass("faq")){
        //단일
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(this).siblings("div").slideUp(200);
        } else {
            $(".acco-box h3").removeClass("active");
            $(this).addClass("active");
            $(".acco-box div").slideUp(200);
            $(this).siblings("div").slideDown(200);
        }
    } else {
        //통일
        if (!$(this).hasClass("active")) {
            $(this).addClass("active");
            $(this).siblings("div").slideDown(200);
        } else {
            $(this).removeClass("active");
            $(this).siblings("div").slideUp(200);
        }
    }
});

//아코디언 - 검색
$(".acco-search input[type='text']").keydown(function(e) {
    if (e.keyCode === 13) {
        if (window.event) {
            e.preventDefault();
            if($(this).val().trim() == "") {
                confirmOpen();
                showGate();
                $(".gate p").html("검색어를 입력해 주세요.");
            } else {
                $(".acco-search").submit();
            }
        }
    }
});

//비밀번호 보기
$(".form-view").on("click", ".view", function(){
    $(this).toggleClass("on");
    if($(this).hasClass("on")) {
        $(this).siblings("input").attr("type", "text");
    } else {
        $(this).siblings("input").attr("type", "password");
    }
});

//숫자만 입력 가능 (소수점 가능)
$(".form-num input").on("input", function(){
    this.value = this.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1");
});

//글자수 제한(3자리)
function numberMaxLength(e){
    if(e.value.length > 3){
        e.value = e.value.slice(0, 3);
    }
}

//동의 체크박스
$(".form-chk input[type='checkbox']").on("click", function(){
    if ($(this).prop("checked")) {
        $(this).parents("label").addClass("active");
    } else {
        $(this).parents("label").removeClass("active");
    }

    var tot  = $(".form-chk input[type='checkbox']").length;
    var chkNum = $(".form-chk input[type='checkbox']:checked").length;

    //쪽지 - 전체 선택 제어
    if($(".note_all").length > 0) {
        if(tot == chkNum) {
            $(".note_all").addClass("on");
        } else {
            $(".note_all").removeClass("on");
        }
    }
});

//카테고리 선택
$(".form-choice input[type='checkbox']").on("click", function(){
    $(".form-choice input[type='checkbox']").prop("checked", false);
    $(this).prop("checked", true);
    
    if ($(this).prop("checked")) {
        $(".form-choice label").removeClass("active");
        $(this).parents("label").addClass("active");
    }

    //신규 팀 등록 - 유니폼 색상 입력란
    if($(".form-choice").hasClass("uniform")){
        if($(".uniform #choice_1").prop("checked")) {
            $(this).closest(".form-group").siblings(".color").removeClass("hide");
            $(".color input").val("");
        } else {
            $(this).closest(".form-group").siblings(".color").addClass("hide");
            $(".color input").val("없음");
        }
    }
});

//커뮤니티 - 공통 하단
$(".commu_bot").on("click", "span", function(){
    if($(this).hasClass("search")) {
        //검색
        $(".commu_search").show(170);
        $(".commu_search input").focus();
    } else if($(this).hasClass("more")) {
        //더보기
        $(this).toggleClass("on");
        if($(this).hasClass("on")) {
            $(".commu_bot .more_item").show(170);
        } else {
            $(".commu_bot .more_item").hide(170);
        }
    } else if($(this).hasClass("del")) {
        //쪽지 - 삭제
        confirmOpen();
        if($(".note_list input:checked").length > 0) {
            showLast();
            $(".last .confirm-done").hide();
            $(".last .noteDel_done").show();
            $(".last p").html("삭제된 쪽지는 복구할 수 없습니다.<br>선택하신 쪽지를 삭제 하시겠습니까?");
        } else {
            showGate();
            $(".gate p").html("삭제하시려는 쪽지를 선택해 주세요.");
        }
    } else if($(this).hasClass("save")) {
        //쪽지 - 보관
        confirmOpen();
        if($(".note_list input:checked").length > 0) {
            showLast();
            $(".last .confirm-done").hide();
            $(".last .noteSave_done").show();
            $(".last p").html("선택하신 쪽지는 보관함으로 이동됩니다.<br>쪽지를 보관 하시겠습니까?");
        } else {
            showGate();
            $(".gate p").html("보관하시려는 쪽지를 선택해 주세요.");
        }
    } else if($(this).hasClass("report")) {
        //쪽지 - 신고
        confirmOpen();
        if($(".note_list input:checked").length > 0) {
            showLast();
            $(".last .confirm-done").hide();
            $(".last .noteReport_done").show();
            $(".last p").html("선택하신 쪽지는 관리자에게 신고 처리됩니다.<br>쪽지를 신고 하시겠습니까?");
        } else {
            showGate();
            $(".gate p").html("신고하시려는 쪽지를 선택해 주세요.");
        }
    } else if($(this).hasClass("inqu_del")) {
        //문의글 - 삭제
        confirmOpen();
        if($(".note_list input:checked").length > 0) {
            showLast();
            $(".last .confirm-done").hide();
            $(".last .inquDel_done").show();
            $(".last p").html("삭제된 문의글은 복구할 수 없습니다.<br>선택하신 문의글을 삭제 하시겠습니까?");
        } else {
            showGate();
            $(".gate p").html("삭제하시려는 문의글을 선택해 주세요.");
        }
    } 
});

//커뮤니티 - 검색
$(".commu_search").on("click", "button", function(){
    if($(".commu_search input").val().trim() == "") {
        confirmOpen();
        $(".gate p").html("검색어를 입력하신 후에 확인을 눌러주세요.");
        $(".commu_search input").val("").focus();
    } else {
        $(this).attr("type", "submit");
    }
});

//커뮤니티 - 검색 닫기
$(".commu_search").on("click", "span", function(){
    $(this).siblings("input").val("");
    $(this).closest(".commu_search").hide(170);
});

//커뮤니티 - 검색 초기화
$(".commu_searchResult").on("click", "span", function(){
    $(".commu_searchResult").hide();
    history.replaceState({}, null, location.pathname);
    location.reload();
});

//커뮤니티 - 더보기 tooltip 닫기
$(document).click(function(e){ 
    if(!$(e.target).is(".commu_bot .more")){
        $(".commu_bot .more").removeClass("on");
        $(".commu_bot .more_item").hide(170);
    }
});

//게시판 & 클럽 이미지 업로드
$(document).on("change", ".commu_file input, #club_img", function(){
    var fileName = $(this).val();
    var fileId = $(this).attr("id");

    if(fileName != ""){
        var ext = $(this).val().split(".").pop().toLowerCase();
        if($.inArray(ext, ["gif","png","jpg","jpeg","doc","docx","xls","xlsx","hwp"]) == -1) {
            confirmOpen();
            showGate();
            $(".gate p").html("이미지 파일 확장자만 등록 가능합니다.");
            $(this).val("");
            return;
        }
        readURL(this, fileId);
    }
});

function readURL(input, fileId) {
    if (input.files && input.files[0]) {
        var reader = new FileReader();
        reader.onload = function(e) {
            if(fileId != "club_img") {
                var img_html = `<p>
                                    <span class="del"></span>
                                    <img src="${e.target.result}">
                                </p>`;
                $("#"+fileId).closest("li").append(img_html);
                $("#"+fileId).closest("li").find("div").addClass("hide");
            } else {
                $(".commu_embl img").attr("src", e.target.result);;
                $(".commu_embl label").addClass("hide");
                $(".commu_embl div").removeClass("hide");
            }

        }
        reader.readAsDataURL(input.files[0]);
    }
}

//게시판 이미지 파일 삭제
$(document).on("click", ".commu_file .del", function(){
    $(this).closest("p").siblings("div").removeClass("hide");
    $(this).closest("p").siblings("div").find("input").val("");
    $(this).closest("p").remove();
});

//엠블럼 이미지 파일 삭제
$(document).on("click", ".commu_embl .del", function(){
    $(this).closest(".commu_embl").find("input").val("");
    $(".commu_embl div").addClass("hide");
    $(".commu_embl label").removeClass("hide");
});

//날짜 포커스 효과
$(".form-date  input, .form-date select").on("focus", function(){
    $(this).closest(".form-date").addClass("active");
});
$(".form-date  input, .form-date select").on("blur", function(){
    $(this).closest(".form-date").removeClass("active");
});

//쪽지 - 전체 선택
$(".note_all").on("click", function(){
    $(this).toggleClass("on");
    if($(this).hasClass("on")) {
        $(".note_list label").addClass("active");
        $(".note_list input[type='checkbox']").prop("checked", true);
    } else {
        $(".note_list label").removeClass("active");
        $(".note_list input[type='checkbox']").prop("checked", false);
    }
});

//확인 모달 - 열기
$(".confirm-open").on("click", function(){
    var is_val = true;
    confirmOpen();

    $(".form-box input, .form-box textarea, .form-box select").each(function(){
        if($(this).closest(".form-group").attr("data-type") === "name") {
            //이름
            if($(this).val() == ""){
                $(".gate p").html("이름을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "email") {
            //이메일
            var filter = /^([\w-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([\w-]+\.)+))([a-zA-Z]{2,4}|[0-9]{1,3})(\]?)$/;
            if($(this).val() == ""){
                $(".gate p").html("이메일을 입력해 주세요.");
                return is_val = false;
            } else if (!filter.test($(this).val().trim())) {
                $(".gate p").html("올바른 형식의 이메일이 아닙니다.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "id") {
            //아이디
            if($(this).val() == ""){
                $(".gate p").html("아이디를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "psw") {
            //비밀번호
            if($(this).val() == ""){
                $(".gate p").html("비밀번호를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "pswChk") {
            //비밀번호 확인
            if($(this).val() == ""){
                $(".gate p").html("위의 비밀번호와 동일한 비밀번호를<br>다시 한번 더 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "pswNew") {
            //새로운 비밀번호
            if($(this).val() == ""){
                $(".gate p").html("새로운 비밀번호를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "title") {
            //제목
            if($(this).val() == ""){
                $(".gate p").html("제목을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "content") {
            //내용
            if($(this).val() == ""){
                $(".gate p").html("내용을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "choice") {
            //카테고리 선택
            if($(".form-choice input:checkbox").is(":checked") != true) {
                $(".gate p").html("카테고리를 선택해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-chk").attr("data-type") === "agree") {
            //약관 동의
            if(!$(this).prop("checked")){
                $(".gate p").html("약관 동의에 체크해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "clubName") {
            //클럽명
            if($(this).val() == ""){
                $(".gate p").html("클럽명을 입력해 주세요.");
                return is_val = false;
            } else {
                if(!$(this).siblings("button").hasClass("pass")){
                    $(".gate p").html("클럽명 중복 확인을 해주세요.");
                    return is_val = false;
                }
            }
        } else if($(this).closest(".form-group").attr("data-type") === "place") {
            //지역
            if($(this).val() == ""){
                $(".gate p").html("지역을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "color") {
            //색상
            if($(this).val() == ""){
                $(".gate p").html("유니폼 색상을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "embl") {
            //엠블럼
            if($(".commu_embl img").attr("src") == "") {
                $(".gate p").html("클럽 엠블럼을 등록해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "contentInfo") {
            //소개글
            if($(this).val() == ""){
                $(".gate p").html("소개글을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "game_date") {
            //경기날짜
            if($(this).val() == ""){
                $(".gate p").html("경기 날짜를 설정해 주세요.");
                return is_val = false;
            }
        }else if($(this).closest(".form-group").attr("data-type") === "game_time") {
            //경기시간
            if($(this).val() == ""){
                $(".gate p").html("경기 시간을 선택해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "game_score") {
            //스코어
            if($(this).val() == ""){
                $(".gate p").html("경기 스코어를 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "game_away") {
            //상대팀
            if($(this).val() == ""){
                $(".gate p").html("상대팀을 입력 또는 선택해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "stet_date") {
            //생년월일
            if($(this).val() == ""){
                $(".gate p").html("생년월일을 설정해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "stet_body") {
            //신체
            if($(this).val() == ""){
                $(".gate p").html("신장과 체중을 입력해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "stet_level") {
            //등급
            if($(this).val() == ""){
                $(".gate p").html("등급을 선택해 주세요.");
                return is_val = false;
            }
        } else if($(this).closest(".form-group").attr("data-type") === "stet_star") {
            //개인기
            if($(this).val() == ""){
                $(".gate p").html("개인기를 선택해 주세요.");
                return is_val = false;
            }
        }
    });

    if(is_val) {
        showLast();
    } else{
        showGate();
    }
});

//확인 모달 - 닫기 (확인 - submit)
$(".confirm-done").on("click", function(){
    confirmClose();
    if($(this).prop("tagName") == "BUTTON") {
        console.log("form submit 성공");
        //$(this).attr("type", "submit");
        $(".loading").fadeIn(200);
        setTimeout(() => {
            if($(this).hasClass("joinus")) {
                $(location).attr("href", "./result_mail.html");
            } else if($(this).hasClass("mailInfo_ok")) {
                $(location).attr("href", "./result_mail_info.html");
            } else if($(this).hasClass("commuFree_ok")) {
                $(location).attr("href", "./community_free.html");
            } else if($(this).hasClass("commuSub_ok")) {
                $(location).attr("href", "./community_sub.html");
            } else if($(this).hasClass("commuClub_ok")) {
                $(location).attr("href", "./community_club.html");
            } else if($(this).hasClass("mypage_ok")) {
                $(location).attr("href", "./mypage.html");
            } else {
                $(location).attr("href", "./main.html");
            }
        }, 2000);
    }
});

//확인 모달 - 닫기 (휘소)
$(".confirm-cancel").on("click", function(){
    confirmClose();
});

//확인 모달 - 열기 함수
function confirmOpen(){
    $(".confirm-modal").fadeIn(200);
    $(".confirm-box").slideDown(200);
}

//확인 모달 - 닫기 함수
function confirmClose(){
    $(".confirm-modal").fadeOut(200);
    $(".confirm-box").slideUp(200);
}

//확인 모달 - last 보여주기
function showLast(){
    $(".confirm-box.gate").hide();
    $(".confirm-box.last").show();
}

//확인 모달 - gate 보여주기
function showGate(){
    $(".confirm-box.last").hide();
    $(".confirm-box.gate").show();
}