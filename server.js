const http=require("http"),fs=require("fs/promises"),path=require("path");
const PORT=process.env.PORT||5000;
const FILE=path.join(__dirname,"data","appointments.json");
const PUBLIC=path.join(__dirname,"public");
const doctors=[
 {id:"anjali",name:"Dr. Anjali Rao",specialty:"Cardiology"},
 {id:"vikram",name:"Dr. Vikram Reddy",specialty:"General Physician"},
 {id:"neha",name:"Dr. Neha Sharma",specialty:"Dermatology"}
];
const slots=["15 Dec, 10:00 AM","15 Dec, 11:00 AM","15 Dec, 12:00 PM","16 Dec, 10:00 AM","16 Dec, 11:00 AM"];
function send(res,status,data,type="application/json"){res.writeHead(status,{"Content-Type":type,"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"});res.end(type.includes("json")?JSON.stringify(data):data);}
function body(req){return new Promise((resolve,reject)=>{let s="";req.on("data",c=>s+=c);req.on("end",()=>{try{resolve(JSON.parse(s||"{}"));}catch{reject(Error("Invalid JSON body"));}});req.on("error",reject);});}
async function read(){try{return JSON.parse(await fs.readFile(FILE,"utf8"));}catch{return [];}}
async function save(a){await fs.writeFile(FILE,JSON.stringify(a,null,2));}
http.createServer(async(req,res)=>{
 const url=new URL(req.url,`http://${req.headers.host}`);
 if(req.method==="OPTIONS")return send(res,204,{});
 if(req.method==="GET"&&url.pathname==="/api/doctors")return send(res,200,{data:doctors});
 if(req.method==="GET"&&url.pathname==="/api/slots")return send(res,200,{data:slots});
 if(req.method==="GET"&&url.pathname==="/api/appointments")return send(res,200,{data:await read()});
 if(req.method==="POST"&&url.pathname==="/api/appointments"){
  try{
   const b=await body(req);
   if(!b.patientName||!b.patientName.trim())return send(res,400,{error:"Patient name is required"});
   if(!/^[0-9]{10}$/.test(String(b.phone||"")))return send(res,400,{error:"Phone must be 10 digits"});
   const doctor=doctors.find(d=>d.id===b.doctorId);
   if(!doctor)return send(res,400,{error:"Please select a valid doctor"});
   if(!slots.includes(b.slot))return send(res,400,{error:"Please select a valid time slot"});
   const list=await read();
   const clash=list.find(a=>a.doctorId===b.doctorId&&a.slot===b.slot);
   if(clash)return send(res,409,{error:`${b.slot} is already booked. Pick another slot.`});
   const appointment={id:`APT${1001+list.length}`,patientName:b.patientName.trim(),phone:String(b.phone),doctorId:doctor.id,doctor:doctor.name,specialty:doctor.specialty,slot:b.slot,createdAt:new Date().toISOString()};
   list.push(appointment);await save(list);
   return send(res,201,{message:"Appointment booked",data:appointment});
  }catch(e){return send(res,400,{error:e.message});}
 }
 if(req.method==="GET"&&url.pathname==="/"){
  const f=await fs.readFile(path.join(PUBLIC,"index.html"));return send(res,200,f.toString(),"text/html; charset=utf-8");
 }
 if(req.method==="GET"&&url.pathname==="/style.css"){
  const f=await fs.readFile(path.join(PUBLIC,"style.css"));return send(res,200,f.toString(),"text/css");
 }
 if(req.method==="GET"&&url.pathname==="/app.js"){
  const f=await fs.readFile(path.join(PUBLIC,"app.js"));return send(res,200,f.toString(),"application/javascript");
 }
 return send(res,404,{error:"Route not found"});
}).listen(PORT,()=>console.log(`Appointment app running at http://localhost:${PORT}`));
