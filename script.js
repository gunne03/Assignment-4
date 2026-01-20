var missingValue = "";
var errmsg = "";
function isEmail(email) {
  var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  return regex.test(email);
}
function isStrongPassword(password) {
  var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}
$("#showPassword").change(function () {
  $("#password, #confirmpassword").attr(
    "type",
    this.checked ? "text" : "password"
  );
});

// $("#name").on("blur", function() {
//     if ( $(this).val().match('^[a-zA-Z]{3,16}$') ) {
//         alert( "Valid name" );
//     } else {
//         alert("That's not a name");
//     }
// });
$("#phno").on("input", function () {
  this.value = this.value.replace(/\D/g, '');
});

$("#submitbutton").click(function(){
    var password = $("#password").val();
    if($("#name").val() == ""){
        missingValue += "<p>Name not filled!</p>" 
    }
    if($("#email").val() == ""){
        missingValue += "<p>Email not filled!</p>" 
    }
    if($("#phno").val() == ""){
        missingValue += "<p>Phone-Number not filled!</p>" 
    }
    if ($("#phno").val().length !== 10) {
    errmsg += "<p>Phone number must be exactly 10 digits</p>";
    }
    if($("#password").val() == ""){
        missingValue += "<p>Password not filled!</p>" 
    }  
    if(isEmail($("#email").val()) == false){
        errmsg += "<p>Email is not valid!</p>" 
    }
    if($.isNumeric($("#phno").val()) == false){
       errmsg += "<p>Phone no. is not valid!</p>"
    }
    if($("#password").val() != $("#confirmpassword").val()){
       errmsg += "<p>Password does not match!</p>"
    }
    if(!isStrongPassword(password)){
        errmsg += "Password must be at least 8 characters and include uppercase, lowercase, and a number."
    }
    if(errmsg == "" && missingValue === ""){
        $("#success").show().html("You are registered successfully!!!")
    }else{
        $("#errors").show().html(errmsg + missingValue + password)
    }
     
})