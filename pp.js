// q1
var date1 = new Date();
document.write(date1);
// q2
var monthsname = [
    "Jan",
    "Feb",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];
var date = new Date();
document.write("current month: ", monthsname[date.getMonth()]);
// q3
var date3 = new Date();
var days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];
var fd = days[date3.getDay()].slice(0, 3);
document.write(fd);
// q4
var today = new Date();
var day = today.getDay(); // 0 = Sunday, 6 = Saturday

// Array of day names
var dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

var currentDay = dayNames[day];

if (day === 0 || day === 6) {
    document.write("Today is " + currentDay + ". It's Fun day!");
} else {
    document.write("Today is " + currentDay + ". It's a working day.");
}
// q5
var today = new Date();
var date = today.getDate();

if (date < 16) {
    document.write("First fifteen days of the month");
} else {
    document.write("Last days of the month");
}
// q6
var now = new Date();
var ms = now.getTime();
var min = Math.floor(ms / (1000 * 60));
document.write("current time: ", now, "<br>");
document.write("milisecond since 1970:", ms, "<br>");
document.write("minutes since 1970:", min, "<br>");
// q7
var currentDate = new Date();
var currentHour = currentDate.getHours();

if (currentHour < 12) {
    document.write("It's AM");
} else {
    document.write("It's PM");
}
// q8
var laterDate = new Date("December 31, 2020");
document.write("Later date: " + laterDate);

// q9
var ramadanStart = new Date("June 18, 2015");
var today = new Date();

var timeDiff = today.getTime() - ramadanStart.getTime();
var daysPassed = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

document.write(daysPassed + " days have passed since 1st Ramadan, 2015");
// q10
var referenceDate = new Date("January 1, 2015");
var ramadanStart = new Date("June 18, 2015");

var timeDiff = ramadanStart.getTime() - referenceDate.getTime();
var secondsElapsed = Math.floor(timeDiff / 1000);

document.write(
    "Seconds elapsed between beginning of 2015 and 1st Ramadan: " + secondsElapsed
);
// q11
var now = new Date();
document.write("<h2>Current Time: " + now + "</h2>");
var oneHourAgo = new Date(now);
oneHourAgo.setHours(now.getHours() - 1);
document.write("<h2>1 Hour Ago: " + oneHourAgo + "</h2>");
// q12
var now = new Date();
document.write("<h2>Current Date: " + now + "</h2>");
var hundredYearsBack = new Date(now);
hundredYearsBack.setFullYear(now.getFullYear() - 100);
document.write("<h2>100 Years Back: " + hundredYearsBack + "</h2>");
// q13
var age = +prompt("Enter Your Age:-");
var birth = new Date();
var b2 = birth.getFullYear();
var fn = b2 - age;
document.write("<b><h3>Current Age:</h3></b> ", age);
document.write("<b><h3>Birth Year:</h3></b> ", fn);
// q14
var customerName = prompt("Enter Customer Name:");
var month = prompt("Enter Current Month:");
var numberOfUnits = +prompt("Enter Number of Units:");
var chargesPerUnit = +prompt("Enter Charges per Unit:");
var netAmountPayable = (numberOfUnits * chargesPerUnit).toFixed(2);
var latePaymentSurcharge = 350;
var grossAmountPayable = (
    parseFloat(netAmountPayable) + latePaymentSurcharge
).toFixed(2);
document.write("<h1>K-Electric Bill</h1>");
document.write("<p><b>Customer Name:</b> " + customerName + "</p>");
document.write("<p><b>Month:</b> " + month + "</p>");
document.write("<p><b>Number of Units:</b> " + numberOfUnits + "</p>");
document.write("<p><b>Charges per Unit:</b> " + chargesPerUnit + "</p><br>");
document.write(
    "<p><b>Net Amount Payable (within Due Date):</b> " + netAmountPayable + "</p>"
);
document.write(
    "<p><b>Late Payment Surcharge:</b> " + latePaymentSurcharge + "</p>"
);
document.write(
    "<p><b>Gross Amount Payable (after Due Date):</b> " +
    grossAmountPayable +
    "</p>"
);