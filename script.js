

////////////////////        ConCatenate Some String


document.getElementById("some-String").onclick=function()
{
var message= "Suleman-shahul";
var name="Ertugrul";
var banger="!";
alert(message +" "+ name +" "+ banger)
document.getElementById("statement").innerHTML="Suleman-shahul-Ertugrul !";
}


//////////////////////////        Ask Name From User

document.getElementById("name-User").onclick = function()
{
 var firstName = prompt("Please Enter Your First Name")

if(firstName)
{
    alert("Good Morning"+" "+firstName)
}
else
{
return;
}
document.getElementById("output").innerHTML="<p class 'text-center'>Good Morning"+" "+firstName;
}


////////////////////////////      Comparison Operators
 document.getElementById("Compare-Operator").onclick=function()
{
    var one = +prompt("please enter your first number");
    var two = +prompt("please enter your Second number");
    if(one>two)
    {
        alert(one +  " is greater than  " + two )
        document.getElementById("output").innerHTML=one+" is greater than "+ two;
    }
    else if(one<two)
    {
        alert(two + " is greater than " + one)
        document.getElementById("output").innerHTML=one+" is not greater than "+ two;
    }

    else if(one=two)
    {
    alert("Both values are equal")
    }
    else
    {
return;
    }
}
/////////////////////////////      Testing set of Condition

document.getElementById("Test-set").onclick=function()
{
    var age = +prompt("please enter your age number");
    
    if(age<16&&age>0)
    {
        alert("you are baby" )
        document.getElementById("output").innerHTML="you are baby"
    }
    else if(age>17&&age<24)
    {
        alert("you are teenager")
        document.getElementById("output").innerHTML="you are teenager";
    }
    else if(age>23&&age<40)
    {
        alert("you are young ")
        document.getElementById("output").innerHTML="you are young ";
    }
    else if(age<41&&age>70)
    {
        alert("you are old")
        document.getElementById("output").innerHTML="you are old";
    }
else{
    return;

}

}
//////////////////////////////////////      if else if
document.getElementById("else-if").onclick=function()
{
    var num1=10;
    var num2=10;
    var num1= +prompt("Please enter num1 value");
    if(num1>num2)
    {
        alert("Yes, your 1st condition is true" )
        document.getElementById("output").innerHTML="Yes, 1st your condition is true";
    }
    else if(num1==num2)
    {
        alert("Yes, your 2nd condition is true")
        document.getElementById("output").innerHTML="Yes, your 2nd condition is true";
    }
else
{
    return;
}
}
///////////////////////////    if-statement-nested
document.getElementById("if-nested").onclick=function()
{
    var age = +prompt("please enter your age number");
   
    if(age>10&&age<50)
    {
        var weight = +prompt("please enter your weight number");
        if(weight<70)
        {
            alert("you'r are a smart man")
            document.getElementById("output").innerHTML="you'r are a smart man";
        }
        else
        {
            alert("you'r are a fat guy")
            document.getElementById("output").innerHTML="you'r are a fat guy";
        }
    }
    else if (age<10&&age>1)
    {
        alert("you are a baby")
        document.getElementById("output").innerHTML="you are a baby";
    }
    else
    {
        return;
    }

    }
///////////////// login
    document.getElementById("log-in").onclick=function()
    {
        var userName = prompt("Enter your userName");
        var pass = prompt("Enter your password");
        if(userName=="usama" && pass =="007")
        {
alert("Your Password is Correct");
document.getElementById("output").innerHTML="Your Password is Correct ";
        }
else if(userName!=="usama"|| pass!=="007")
        {
alert("Your Password and Username is incorrect");
document.getElementById("output").innerHTML="Your password is incorrect";
        }
        else
        {
            return;
        }
    }

//clear btn 1
document.getElementById("cleaOne").onclick = function () {
    document.getElementById("statement").innerHTML = ""
}

//clear btn 2
document.getElementById("clearTwo").onclick = function () {
    document.getElementById("output").innerHTML = ""

}





    