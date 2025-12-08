function validate() {
    var name1 = document.getElementById("name") .value;
    var pass = document.getElementById("pass").value;

    if( name1 ==""){
        alert ("Enter the name");
        document.form1.name.focus();
        return false;
    }
    if( !isNaN(name1)){
        alert("Enter alphabets only");
        document.form1.name.value="";
        document.form1.name.focus();
        return false;
    }
    if(pass <6){
        alert("Enter atleast 6 characters");
        document.form1.pass.value="";
        document.form1.pass.focus();
        return false;
    }
    return true;
}