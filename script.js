$(document).ready(function(){

    let count = $(".notification").length;

    // Toggle panel with smooth slide + fade
    $("#toggleBtn").click(function(){
        $("#panel").stop(true,true).slideToggle(300).fadeToggle(200);
    });

    // Click notification → bounce + glow
    $(".notification").click(function(e){

        if($(e.target).hasClass("close")) return;

        $(this)
            .css("box-shadow", "0 0 20px #00f2ff")
            .animate({marginLeft: "15px"}, 150)
            .animate({marginLeft: "0px"}, 150);
    });

    // Close button → fade out + update count
    $(".close").click(function(){

        let parent = $(this).parent();

        parent.fadeOut(400, function(){
            $(this).remove();

            count--;
            $("#count").text(count);
        });
    });

});