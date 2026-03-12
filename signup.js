function form() {
    var firstname = document.getElementById("firstname").value
    var secondname = document.getElementById("secondname").value
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value
    var confirmpassword = document.getElementById("confirmpassword").value

    if (firstname == "") {
        alert("please enter first name")
        return false;
    } else if (firstname.length <= 3) {
        alert("Please enter more than 3 character")
        return false;
    }
    else if (firstname.length >= 15) {
        alert("Please enter less than 15")
        return false;
    }
    var check1 = /^[A-Za-z]+$/;
    if (!firstname.match(check1)) {
        alert("please enter the aphlabetic")
        return false;
    }
    // second name
    if (secondname == "") {
        alert("Please enter second name")
        return false;
    }
    else if (secondname.length <= 3) {
        alert("please enter more than 3 character")
        return false;

    }
    else if (secondname.length >= 15) {
        alert("Please enter less than 15 character")
        return false;

    }
    var check2 = /^[A-Za-z]+$/
    if (!secondname.match(check2)) {
        alert("please enter the aphlabetic")
        return false;

    }

    if (email == "") {
        alert("Please enter email")
        return false;
    }
    else if (email.indexOf("@") <= 0) {
        alert("Enter valid email id")
        return false;
    }
    else if (password == "") {
        alert("Please enter password")
        return false;
    } else if (password.length <= 8) {
        alert("Please enter more than 8 character ")
        return false;
    } else if (confirmpassword == "") {
        alert("Please enter confirm password")
        return false;
    } else if (confirmpassword <= 8) {
        alert("Please enter more than 8 character ")
        return false;
    } else if (!(confirmpassword == password)) {
        alert(" PASSWORD ARE NOT SAME")
        return false;
    }
    return true;

}