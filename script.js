function login(){
  if(username.value && password.value)
    location="dashboard.html";
  else alert("Enter credentials");
}

function toggle(id){
  let e=document.getElementById(id);
  e.style.display=e.style.display==="block"?"none":"block";
}

function get(k){return JSON.parse(localStorage.getItem(k))||[]}
function save(k,obj,load){
  let d=get(k); d.push(obj);
  localStorage.setItem(k,JSON.stringify(d));
  load(); update(); viewDB();
}

/* LOADERS */
function loadFAQs(){faqList.innerHTML=get("faqs").map(x=>`<li>${x.q}</li>`).join("")}
function loadNotices(){noticeList.innerHTML=get("notices").map(x=>`<li>${x.t}</li>`).join("")}
function loadFees(){feesList.innerHTML=get("fees").map(x=>`<li>${x.a}</li>`).join("")}
function loadAssignments(){asgList.innerHTML=get("assignments").map(x=>`<li>${x.t}</li>`).join("")}
function loadEvents(){evtList.innerHTML=get("events").map(x=>`<li>${x.t}</li>`).join("")}
function loadClubs(){clubList.innerHTML=get("clubs").map(x=>`<li>${x.n}</li>`).join("")}
function loadTT(){ttList.innerHTML=get("timetable").map(x=>`<li>${x.c}</li>`).join("")}
function loadExams(){exList.innerHTML=get("exams").map(x=>`<li>${x.t}</li>`).join("")}
function loadResults(){resList.innerHTML=get("results").map(x=>`<li>${x.s}</li>`).join("")}

function update(){
  c_notices.innerText=get("notices").length;
  c_faqs.innerText=get("faqs").length;
  c_assignments.innerText=get("assignments").length;
  c_events.innerText=get("events").length;
}

function viewDB(){
  dbView.innerText=JSON.stringify(localStorage,null,2);
}

/* INIT */
loadFAQs();loadNotices();loadFees();loadAssignments();
loadEvents();loadClubs();loadTT();loadExams();loadResults();
update();viewDB();
