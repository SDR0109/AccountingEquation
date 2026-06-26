// =========================================
// ACCOUNTING EQUATION GAME
// Version 1.0
// =========================================

function startGame() {

    const studentName = document.getElementById("studentName").value;

    if(studentName=="")
    {
        alert("Please enter your name.");
        return;
    }

    alert(
        "Welcome " +
        studentName +
        "!\n\nThe Accounting Equation Challenge will start soon."
    );

}
