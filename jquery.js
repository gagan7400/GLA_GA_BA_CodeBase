// console.log($);
// console.log($("*"))//it target complete html tag ;
//in vanilla javascript document.querySelector("p").textContent = "this is new text";
// $("p").text("this is new text");
// $("#firstp").text("this is  updated by id");
// $(".firstpara").text("this is updated by class");
// $("div ,p").css("border", "solid")
// $("div p").css("border", "solid")
// $("div > p").css("border", "solid")
// console.log($("[type=radio]"));
// console.log($("[href^=www]").text("target"));//start with 
// $("p:first").text("this is first");
// $("p:last").text("this is last");
// $("p:even").text("this is even");
// $("p:odd").text("this is odd");
// $("p:nth-child(4)").text("this is 4th child");

// BA:- 2,7,12,13,20,22,24,25,27,29,31,33,35, 
//. GA:- 14,39



// Updating the DOM:- 
//text , html ,val ,class, css ,
console.log($("button:first").text())//get text
$("button:first").text("updated") //update text
$("button:last").text("<b>last</b>updated")

console.log($("button:first").html())//get html
$("button:first").html("updated") //update html
$("button:last").html("<b>last</b>updated");

//val() it return the value,to get and update the value of input tag.

$("input:first").val("this is updated value");
console.log($("input").val())// get the value

// addClass ,removeClass, hasClass , toggleClass
let btn = $("button:first")
btn.addClass('abc')
btn.addClass(['abc', "xyz", "jkl", "btn"])
btn.removeClass("xyz");
console.log(btn.hasClass("xyz"));
btn.toggleClass("abc");
//remove if present ,add if not.

//css :- it apply inline css;-
btn.css("color", 'blue');
btn.css({ padding: "5px", borderRadius: "10px" });

// events :-  add event , remove event ,single time run event. :- on ,off ,one 
let handler = () => { console.log("btn click") }
btn.on("click", handler);
btn.one("contextmenu", (e) => {
    e.preventDefault();
    btn.off("click", handler);
});

//show ,hide ,toggle(hide,show) (height,width,opacity)
// fadeIn  ,fedeOut ,fadeToggle, (opacity);
//slideUp ,slideDown ,slideToggle (height,);

// $(".box:first").hide(20,()=>{console.log('hide complete')});
// btn.on("click",()=>{
//     // $(".box:first").show(2000,()=>{console.log('show complete')});

//     $(".box:first").toggle(2000,()=>{console.log('toggle complete')});
// })

// $(".box:first").fadeOut(20);
// btn.on("click", () => {
//     // $(".box:first").fadeIn(2000);
//     $(".box:first").fadeToggle(2000);
// });

// $(".box:first").slideUp(20);
// btn.on("click", () => {
//     // $(".box:first").slideDown(2000);
//     $(".box:first").slideToggle(2000);
// });

//animate ,delay ,stop ,finish methods used to apply animations.
// $(".box:first")
//     .animate({ height: "150px" }, 2000)
//     .delay(2000)
//     .animate({ borderRadius: "20px" }, 1000);
// btn.on("click", () => {
//     // $(".box:first").stop(true, false);
//     $(".box:first").finish();//it complete all the steps
// });

//ajax in jquery :- 
// AJAX : -asyncronous javascript and XML(xmlhttprequest)
let api = "https://jsonplaceholder.typicode.com/posts";
//to call the get api
$.get(api, (res) => { console.log(res) })
//to call the get api whose result is json
$.getJSON(api, (res) => { console.log(res) })

//to post data
$.post(api,    { title: "first", body: "hello body" },
    (res) => { console.log(res); })

$.ajax({url: api, method: "GET",
    success: (res) => {console.log(res) },
    error: (err) => {console.log(err) }
});
console.log($("body").parent())
console.log($("body").parents())
console.log($("body").children())
console.log($("body").siblings())
console.log($("body").prev())
console.log($("body").next());

// BA:- 5,6,7,8,10,11,12,13,16,22,23,24,25,27,28,30,31,37,40,
//GA:-6,14,19,26,37,39