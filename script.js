// Initialize users if not exists
if(!localStorage.getItem("users")){
    localStorage.setItem("users", JSON.stringify([
        {username:"admin", password:"admin123", role:"admin"}
    ]));
}

// Navigation helpers
function logout(){ localStorage.removeItem("currentUser"); window.location.href="index.html"; }

// Get current user
function getCurrentUser(){ return JSON.parse(localStorage.getItem("currentUser")); }

// User creation (Admin)
function createUser(username,password,role){
    if(!username || !password || !role){ alert("Fill all fields!"); return false; }
    let users = JSON.parse(localStorage.getItem("users"));
    if(users.find(u=>u.username===username)){ alert("Username exists!"); return false; }
    users.push({username,password,role});
    localStorage.setItem("users",JSON.stringify(users));
    return true;
}

// Get students
function getStudents(){ return JSON.parse(localStorage.getItem("users")).filter(u=>u.role==="student"); }

// Get teachers
function getTeachers(){ return JSON.parse(localStorage.getItem("users")).filter(u=>u.role==="teacher"); }

// Attendance
function saveAttendance(username,status){
    let attendance = JSON.parse(localStorage.getItem("attendance")||"{}");
    attendance[username] = status;
    localStorage.setItem("attendance",JSON.stringify(attendance));
}

// Grades
function saveGrade(username,grade){
    let grades = JSON.parse(localStorage.getItem("grades")||"{}");
    grades[username]=grade;
    localStorage.setItem("grades",JSON.stringify(grades));
}

// Fees
function saveFee(username,amount){
    let fees = JSON.parse(localStorage.getItem("fees")||"{}");
    fees[username]=amount;
    localStorage.setItem("fees",JSON.stringify(fees));
}

// Timetable
function saveTimetable(className,subject,day,time){
    let timetable = JSON.parse(localStorage.getItem("timetable")||"{}");
    if(!timetable[className]) timetable[className]={};
    timetable[className][day]=subject+" ("+time+")";
    localStorage.setItem("timetable",JSON.stringify(timetable));
}

// Announcements
function addAnnouncement(text){
    let ann = JSON.parse(localStorage.getItem("announcements")||"[]");
    ann.push(text);
    localStorage.setItem("announcements",JSON.stringify(ann));
}
