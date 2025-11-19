// let dayNames = ['Sunday' , 'Monday' , 'Tuesday' , 'Wednesday' , 'Thursday' , 'Friday' , 'Saturday'];
// let dayValue = new Date().getDay();
// console.log(dayNames[dayValue]);

// console.log(date.toLocaleDateString());
//toLocaleTimeString() => time
// toLocaleDateString() => date
// toLocaleString() => date and time
// getDay() => current day but in range format 0-6 , 0 means sunday

// let currentDate = new Date();
// console.log(currentDate);

// console.log('Current Day: '+currentDate.getDay());//0-6 0-sun
// console.log('Current Month: '+currentDate.getMonth());//0-11 0-jan
// console.log('Current Date: '+currentDate.getDate());//1-31
// console.log('Current Year: '+currentDate.getFullYear());//no range 
// console.log('Current Hour: '+currentDate.getHours());//0-23 0-12:am 23-11:pm
// console.log('Current Mins: '+currentDate.getMinutes());//0-59 0- 1 min
// console.log('Current Secs: '+currentDate.getSeconds());//0-59 0-1sec
// console.log('Current MilliSecs: '+currentDate.getMilliseconds());//0-999 1 sec = 1000millisec
// console.log(currentDate.getTime());
// console.log(currentDate.getTimezoneOffset());//timezone offset

setInterval(()=>{
    document.getElementById('time').textContent = new Date().toLocaleString();
},1000)