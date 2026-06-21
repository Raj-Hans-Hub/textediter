function run(){
 
 var code=document.getElementById("code").value;
 var result=document.getElementById("code_result");
 result.innerHTML=code;
 var codebox=document.getElementById("code_box");
 codebox.style.display="none";
 var resultbox=document.getElementById("result_box");
 resultbox.style.display="block";
var btn=document.getElementById("run_btn");
btn.style.display="none";
var resultbtn=document.getElementById("return_btn");
resultbtn.style.display="block";


}

function return_bt(){

 var codebox=document.getElementById("code_box");
 codebox.style.display="block";
 var resultbox=document.getElementById("result_box");
 resultbox.style.display="none";
var btn=document.getElementById("run_btn");
btn.style.display="block";
var resultbtn=document.getElementById("return_btn");
resultbtn.style.display="none";







}
