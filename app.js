const doctor=document.getElementById("doctor"),slot=document.getElementById("slot"),result=document.getElementById("result");
async function load(){const [d,s]=await Promise.all([fetch("/api/doctors"),fetch("/api/slots")]);const doctors=(await d.json()).data,slots=(await s.json()).data;doctor.innerHTML=doctors.map(x=>`<option value="${x.id}">${x.name} (${x.specialty})</option>`).join("");slot.innerHTML=slots.map(x=>`<option>${x}</option>`).join("");}
function show(status,title,message,meta="",kind="idle"){result.innerHTML=`<span class="status ${kind}">${status}</span><h3>${title}</h3><p>${message}</p>${meta?`<p class="meta">${meta}</p>`:""}`;}
document.getElementById("book").addEventListener("click",async()=>{
 const patientName=document.getElementById("name").value.trim(),phone=document.getElementById("phone").value.trim();
 const response=await fetch("/api/appointments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({patientName,phone,doctorId:doctor.value,slot:slot.value})});
 const data=await response.json();
 if(response.status===201){const a=data.data;show("201 CREATED","Appointment confirmed",`${a.patientName} · ${a.doctor}`,`${a.id}  •  ${a.slot}`,"ok");}
 else if(response.status===409){show("409 CONFLICT","That slot is taken",data.error,"Choose another available time.","conflict");}
 else{show("400 BAD REQUEST","Check your details",data.error,"Please correct the form and try again.","bad");}
});
load();