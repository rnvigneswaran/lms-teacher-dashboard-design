import { useState, useRef, useEffect } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────────── */
const C = {
  teal: "#0D7377", tealL: "#E6F4F5", tealM: "#14A5AA",
  forest: "#1A6B3A", forestL: "#E8F5EE",
  amber: "#B45309", amberL: "#FEF3C7",
  rose: "#BE123C", roseL: "#FFF1F2",
  violet: "#5B21B6", violetL: "#EDE9FE",
  sky: "#0369A1", skyL: "#E0F2FE",
  ink: "#0C1A2E", ink2: "#344B6E", ink3: "#7A90B2",
  bg: "#F2F6FA", surface: "#FFFFFF", border: "#DDE5F0",
  fh: "'Bricolage Grotesque', 'Syne', sans-serif",
  fb: "'DM Sans', 'Instrument Sans', sans-serif",
};

/* ─── FONT INJECTION ─────────────────────────────────────────── */
const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body,#root{font-family:${C.fb};background:${C.bg};color:${C.ink};min-height:100vh}
    button{cursor:pointer;font-family:${C.fb}}
    input,select,textarea{font-family:${C.fb}}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-thumb{background:${C.border};border-radius:2px}
    @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
    @keyframes pop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
    .fade{animation:fadeUp .22s ease}
    .slide{animation:slideIn .2s ease}
    .pop{animation:pop .18s ease}
    .spin{animation:spin 1s linear infinite}
  `}</style>
);

/* ─── PRIMITIVES ─────────────────────────────────────────────── */
const Badge = ({ color = "teal", children, style }) => {
  const map = {
    teal:[C.tealL,C.teal], success:[C.forestL,C.forest],
    warn:[C.amberL,C.amber], danger:[C.roseL,C.rose],
    violet:[C.violetL,C.violet], sky:[C.skyL,C.sky],
    draft:["#F1F5F9","#64748B"], submitted:[C.forestL,C.forest],
    locked:["#F1F5F9","#334155"], correction:["#FEF9C3","#854D0E"],
  };
  const [bg,fg] = map[color]||map.teal;
  return <span style={{display:"inline-flex",alignItems:"center",padding:"3px 9px",
    borderRadius:20,background:bg,color:fg,fontSize:11,fontWeight:700,...style}}>{children}</span>;
};

const Btn = ({ v="primary", sz="md", onClick, children, style, full, disabled }) => {
  const sizes = {sm:{padding:"5px 12px",fontSize:12},md:{padding:"9px 18px",fontSize:13},lg:{padding:"13px 24px",fontSize:15}};
  const variants = {
    primary:{background:C.teal,color:"#fff",border:"none"},
    outline:{background:"transparent",border:`1.5px solid ${C.teal}`,color:C.teal},
    danger:{background:C.roseL,color:C.rose,border:`1px solid #FECDD3`},
    success:{background:C.forestL,color:C.forest,border:`1px solid #BBF7D0`},
    warn:{background:C.amberL,color:C.amber,border:`1px solid #FCD34D`},
    ghost:{background:C.bg,color:C.ink2,border:`1px solid ${C.border}`},
    sky:{background:C.skyL,color:C.sky,border:`1px solid #BAE6FD`},
  };
  return <button onClick={onClick} disabled={disabled}
    style={{borderRadius:8,fontFamily:C.fh,fontWeight:700,cursor:disabled?"not-allowed":"pointer",
      transition:"opacity .15s,transform .1s",display:"inline-flex",alignItems:"center",gap:6,
      width:full?"100%":undefined,justifyContent:full?"center":undefined,opacity:disabled?.5:1,
      ...sizes[sz],...variants[v],...style}}
    onMouseEnter={e=>!disabled&&(e.currentTarget.style.opacity=".88")}
    onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</button>;
};

const Card = ({children,style,accent}) => (
  <div style={{background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,
    padding:20,borderLeft:accent?`3px solid ${accent}`:undefined,...style}}>{children}</div>
);

const CardTitle = ({children,action}) => (
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
    <div style={{fontFamily:C.fh,fontSize:14,fontWeight:700,color:C.ink,letterSpacing:"-.2px"}}>{children}</div>
    {action}
  </div>
);

const Inp = ({label,type="text",placeholder,value,onChange,style,as,rows,children,required}) => (
  <div style={{marginBottom:14}}>
    {label&&<label style={{display:"block",fontSize:11,fontWeight:600,color:C.ink2,marginBottom:5,
      textTransform:"uppercase",letterSpacing:".4px"}}>{label}{required&&<span style={{color:C.rose}}> *</span>}</label>}
    {as==="select"?<select value={value} onChange={onChange}
      style={{width:"100%",padding:"10px 13px",border:`1.5px solid ${C.border}`,borderRadius:8,
        fontSize:13,color:C.ink,background:C.surface,outline:"none",appearance:"none",
        backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath fill='%237A90B2' d='M6 8L0 0h12z'/%3E%3C/svg%3E")`,
        backgroundRepeat:"no-repeat",backgroundPosition:"right 12px center",...style}}>{children}</select>
    :as==="textarea"?<textarea value={value} onChange={onChange} rows={rows||3} placeholder={placeholder}
      style={{width:"100%",padding:"10px 13px",border:`1.5px solid ${C.border}`,borderRadius:8,
        fontSize:13,color:C.ink,background:C.surface,outline:"none",resize:"vertical",...style}}/>
    :<input type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{width:"100%",padding:"10px 13px",border:`1.5px solid ${C.border}`,borderRadius:8,
        fontSize:13,color:C.ink,background:C.surface,outline:"none",...style}}/>}
  </div>
);

const KpiCard = ({icon,value,label,delta,deltaUp,accent}) => (
  <div style={{background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,
    padding:20,borderTop:`3px solid ${accent||C.teal}`}}>
    <div style={{fontSize:24,marginBottom:10}}>{icon}</div>
    <div style={{fontFamily:C.fh,fontSize:26,fontWeight:800,color:C.ink,lineHeight:1,marginBottom:4}}>{value}</div>
    <div style={{fontSize:12,color:C.ink3}}>{label}</div>
    {delta&&<div style={{fontSize:11,fontWeight:600,marginTop:6,color:deltaUp?C.forest:C.rose}}>{delta}</div>}
  </div>
);

const ProgBar = ({pct,color=C.teal,h=5}) => (
  <div style={{height:h,background:C.border,borderRadius:3,overflow:"hidden"}}>
    <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:3,transition:"width .4s"}}/>
  </div>
);

const Avatar = ({initials,color=C.teal,bg=C.tealL,size=36}) => (
  <div style={{width:size,height:size,borderRadius:"50%",background:bg,color,
    display:"flex",alignItems:"center",justifyContent:"center",fontFamily:C.fh,
    fontWeight:800,fontSize:size*.33,flexShrink:0}}>{initials}</div>
);

const Divider = () => <div style={{height:1,background:C.border,margin:"2px 0"}}/>;

const TabRow = ({tabs,active,onChange}) => (
  <div style={{display:"flex",gap:2,borderBottom:`1px solid ${C.border}`,marginBottom:18}}>
    {tabs.map(t=><div key={t} onClick={()=>onChange(t)}
      style={{padding:"9px 16px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:C.fh,
        color:active===t?C.teal:C.ink3,borderBottom:active===t?`2.5px solid ${C.teal}`:"2.5px solid transparent",
        marginBottom:-1,transition:"all .15s"}}>{t}</div>)}
  </div>
);

const Modal = ({open,onClose,title,children,width=520}) => {
  if(!open) return null;
  return <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(12,26,46,.5)",
    backdropFilter:"blur(4px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <div onClick={e=>e.stopPropagation()} className="pop"
      style={{background:C.surface,borderRadius:16,padding:28,width,maxWidth:"92vw",
        position:"relative",border:`1px solid ${C.border}`}}>
      <div style={{fontFamily:C.fh,fontSize:18,fontWeight:800,color:C.ink,marginBottom:20,letterSpacing:"-.3px"}}>{title}</div>
      <button onClick={onClose} style={{position:"absolute",top:16,right:16,background:C.bg,
        border:`1px solid ${C.border}`,borderRadius:8,width:32,height:32,display:"flex",
        alignItems:"center",justifyContent:"center",fontSize:16,cursor:"pointer"}}>✕</button>
      {children}
    </div>
  </div>;
};

/* ─── LOADER ─────────────────────────────────────────────────── */
const Loader = ({onDone}) => {
  useState(()=>{setTimeout(onDone,3000)});
  return <div style={{position:"fixed",inset:0,zIndex:9999,display:"flex",flexDirection:"column",
    alignItems:"center",justifyContent:"center",
    background:"conic-gradient(from 190deg at 25% 65%,#0C1A2E 0%,#0D7377 45%,#14A5AA 70%,#0C1A2E 100%)"}}>
    <div style={{width:80,height:80,background:"rgba(255,255,255,.12)",borderRadius:24,
      display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,
      marginBottom:20,border:"1px solid rgba(255,255,255,.18)"}}>👩‍🏫</div>
    <div style={{fontFamily:C.fh,fontSize:26,fontWeight:800,color:"#fff",letterSpacing:"-.5px",marginBottom:4}}>EduConnect</div>
    <div style={{fontSize:13,color:"rgba(255,255,255,.65)",marginBottom:44}}>Teacher Portal</div>
    <div className="spin" style={{width:44,height:44,border:"3px solid rgba(255,255,255,.2)",
      borderTopColor:"#fff",borderRadius:"50%"}}/>
    <div style={{marginTop:14,fontSize:12,color:"rgba(255,255,255,.5)"}}>Loading your dashboard...</div>
  </div>;
};

/* ─── LOGIN ──────────────────────────────────────────────────── */
const Login = ({onLogin}) => (
  <div style={{display:"flex",height:"100vh"}}>
    <div style={{width:500,position:"relative",overflow:"hidden",display:"flex",
      flexDirection:"column",justifyContent:"center",padding:56,
      background:"conic-gradient(from 190deg at 25% 65%,#0C1A2E 0%,#0D7377 45%,#14A5AA 70%,#0C1A2E 100%)"}}>
      <div style={{position:"absolute",top:-80,right:-80,width:360,height:360,
        border:"1px solid rgba(255,255,255,.05)",borderRadius:"50%",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-60,left:-60,width:240,height:240,
        border:"1px solid rgba(255,255,255,.04)",borderRadius:"50%",pointerEvents:"none"}}/>
      <div style={{position:"relative",zIndex:1}}>
        <div style={{width:60,height:60,background:"rgba(255,255,255,.12)",borderRadius:16,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,
          marginBottom:24,border:"1px solid rgba(255,255,255,.15)"}}>👩‍🏫</div>
        <div style={{fontFamily:C.fh,fontSize:36,fontWeight:800,color:"#fff",lineHeight:1.1,
          marginBottom:12,letterSpacing:-1}}>Teacher<br/>Portal</div>
        <div style={{fontSize:14,color:"rgba(255,255,255,.65)",lineHeight:1.7,marginBottom:40}}>
          Manage your classes, upload materials, track attendance, evaluate students — all in one place.
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {[["📚","Learning Materials"],["📝","Assignments"],["📅","Attendance"],["🏆","Mark Entry"]].map(([ic,l])=>(
            <div key={l} style={{display:"flex",alignItems:"center",gap:10,
              background:"rgba(255,255,255,.08)",borderRadius:10,padding:"10px 14px",
              border:"1px solid rgba(255,255,255,.1)"}}>
              <span style={{fontSize:18}}>{ic}</span>
              <span style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,.8)"}}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",
      background:C.bg,padding:48}}>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{fontFamily:C.fh,fontSize:28,fontWeight:800,color:C.ink,marginBottom:6,letterSpacing:"-.5px"}}>Welcome Back 👋</div>
        <div style={{fontSize:14,color:C.ink3,marginBottom:32}}>Sign in to your teacher account</div>
        <Inp label="Teacher ID / Email" placeholder="priya.sharma@school.edu"/>
        <Inp label="Password" type="password" placeholder="••••••••••"/>
        <div style={{textAlign:"right",marginTop:-8,marginBottom:18,fontSize:13,color:C.teal,fontWeight:600,cursor:"pointer"}}>Forgot Password?</div>
        <Btn full sz="lg" onClick={onLogin}>Sign In to Dashboard →</Btn>
        <div style={{marginTop:20,padding:14,background:C.surface,borderRadius:10,
          fontSize:12,color:C.ink3,textAlign:"center",border:`1px solid ${C.border}`}}>
          🔐 Demo — click Sign In to explore all modules
        </div>
      </div>
    </div>
  </div>
);

/* ─── SIDEBAR NAV ────────────────────────────────────────────── */
const NAV_ITEMS = [
  {id:"dashboard",icon:"🏠",label:"Dashboard"},
  {id:"classes",icon:"🎓",label:"My Classes"},
  {id:"materials",icon:"📚",label:"Learning Materials"},
  {id:"assignments",icon:"📝",label:"Assignments",badge:"3"},
  {id:"quizzes",icon:"🧠",label:"Quizzes & Assessments"},
  {id:"attendance",icon:"📅",label:"Attendance"},
  {id:"performance",icon:"🏆",label:"Student Performance"},
  {id:"marks",icon:"✏️",label:"Mark Entry",badge:"2"},
  {id:"communication",icon:"💬",label:"Communication",badge:"5"},
  {id:"announcements",icon:"📢",label:"Class Announcements"},
];

const Sidebar = ({active,onNav,onLogout}) => (
  <aside style={{position:"fixed",top:0,left:0,width:252,height:"100vh",
    background:C.ink,display:"flex",flexDirection:"column",zIndex:100,overflow:"hidden"}}>
    <div style={{padding:"18px 20px",borderBottom:"1px solid rgba(255,255,255,.07)"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:38,height:38,background:C.teal,borderRadius:10,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:19}}>👩‍🏫</div>
        <div>
          <div style={{fontFamily:C.fh,fontSize:15,fontWeight:800,color:"#fff",letterSpacing:"-.3px"}}>EduConnect</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,.4)",marginTop:1}}>Teacher Portal</div>
        </div>
      </div>
    </div>
    <div style={{padding:"12px 20px",borderBottom:"1px solid rgba(255,255,255,.07)",
      display:"flex",alignItems:"center",gap:10}}>
      <div style={{width:38,height:38,borderRadius:"50%",background:C.tealL,
        display:"flex",alignItems:"center",justifyContent:"center",fontFamily:C.fh,
        fontWeight:800,fontSize:13,color:C.teal,flexShrink:0}}>PS</div>
      <div style={{minWidth:0}}>
        <div style={{fontSize:13,fontWeight:600,color:"#fff",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>Priya Sharma</div>
        <div style={{fontSize:10,color:"rgba(255,255,255,.4)"}}>Mathematics · Class 10-A</div>
      </div>
    </div>
    <nav style={{flex:1,overflowY:"auto",padding:"10px 10px"}}>
      {NAV_ITEMS.map(item=>{
        const isActive = active===item.id;
        return <div key={item.id} onClick={()=>onNav(item.id)}
          style={{display:"flex",alignItems:"center",gap:10,padding:"9px 10px",borderRadius:8,
            cursor:"pointer",marginBottom:1,transition:"all .15s",
            background:isActive?C.teal:"transparent",
            boxShadow:isActive?"0 4px 14px rgba(13,115,119,.35)":"none"}}
          onMouseEnter={e=>!isActive&&(e.currentTarget.style.background="rgba(255,255,255,.06)")}
          onMouseLeave={e=>!isActive&&(e.currentTarget.style.background="transparent")}>
          <span style={{fontSize:17,width:22,textAlign:"center",flexShrink:0}}>{item.icon}</span>
          <span style={{fontSize:13,fontWeight:isActive?600:500,
            color:isActive?"#fff":"rgba(255,255,255,.7)",flex:1}}>{item.label}</span>
          {item.badge&&<span style={{background:"rgba(255,255,255,.18)",color:"#fff",
            fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:10}}>{item.badge}</span>}
        </div>;
      })}
    </nav>
    <div style={{padding:"12px 16px",borderTop:"1px solid rgba(255,255,255,.07)"}}>
      <button onClick={onLogout}
        style={{display:"flex",alignItems:"center",gap:8,padding:"9px 10px",borderRadius:8,
          color:"rgba(255,255,255,.45)",fontSize:13,fontWeight:500,width:"100%",
          background:"none",border:"none",transition:"all .15s"}}
        onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,.06)";e.currentTarget.style.color="rgba(255,255,255,.8)";}}
        onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="rgba(255,255,255,.45)";}}>
        ← Sign Out
      </button>
    </div>
  </aside>
);

/* ─── TOPBAR ─────────────────────────────────────────────────── */
const PAGE_TITLES = {
  dashboard:"Dashboard",classes:"My Classes",materials:"Learning Materials",
  assignments:"Assignments",quizzes:"Quizzes & Assessments",attendance:"Attendance",
  performance:"Student Performance",marks:"Mark Entry",
  communication:"Communication",announcements:"Class Announcements",
};

const Topbar = ({page}) => (
  <header style={{height:60,background:C.surface,borderBottom:`1px solid ${C.border}`,
    display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 28px",
    position:"sticky",top:0,zIndex:50}}>
    <div style={{fontFamily:C.fh,fontSize:19,fontWeight:700,color:C.ink,letterSpacing:"-.3px"}}>
      {PAGE_TITLES[page]||page}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      <div style={{fontSize:12,color:C.ink3}}>AY 2025–2026</div>
      <button style={{width:36,height:36,border:`1px solid ${C.border}`,borderRadius:8,
        background:C.surface,display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:17,cursor:"pointer",position:"relative"}}>
        🔔
        <span style={{position:"absolute",top:6,right:6,width:7,height:7,
          background:C.rose,borderRadius:"50%",border:`2px solid ${C.surface}`}}/>
      </button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <Avatar initials="PS" size={34}/>
        <div>
          <div style={{fontSize:13,fontWeight:600,color:C.ink}}>Priya Sharma</div>
          <div style={{fontSize:11,color:C.ink3}}>Mathematics</div>
        </div>
      </div>
    </div>
  </header>
);

/* ═══════════════════ PAGE COMPONENTS ═══════════════════════════ */

/* ─── DASHBOARD ──────────────────────────────────────────────── */
const Dashboard = ({onNav}) => (
  <div className="fade">
    <div style={{background:`linear-gradient(135deg,${C.teal} 0%,${C.tealM} 60%,#14B8BD 100%)`,
      borderRadius:16,padding:"24px 28px",color:"#fff",marginBottom:20,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:-40,top:-40,width:200,height:200,
        background:"rgba(255,255,255,.07)",borderRadius:"50%",pointerEvents:"none"}}/>
      <div style={{position:"relative",zIndex:1}}>
        <div style={{fontFamily:C.fh,fontSize:13,opacity:.8,marginBottom:4}}>Good Morning ☀️</div>
        <div style={{fontFamily:C.fh,fontSize:22,fontWeight:800,marginBottom:16}}>Priya Sharma · Mathematics</div>
        <div style={{display:"flex",gap:28}}>
          {[["4","Assigned Classes"],["180","Total Students"],["94%","Avg Attendance"],["A+","Avg Grade"]].map(([v,l],i)=>(
            <div key={i} style={{textAlign:"center",borderLeft:i>0?"1px solid rgba(255,255,255,.2)":undefined,paddingLeft:i>0?28:0}}>
              <div style={{fontFamily:C.fh,fontSize:24,fontWeight:800}}>{v}</div>
              <div style={{fontSize:11,opacity:.75,marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:20}}>
      <KpiCard icon="📚" value="18" label="Materials Uploaded" delta="↑ 3 this week" deltaUp accent={C.teal}/>
      <KpiCard icon="📝" value="3" label="Pending Assignments" delta="2 due tomorrow" accent={C.amber}/>
      <KpiCard icon="🧠" value="1" label="Live Quiz Active" delta="Science · Running now" deltaUp accent={C.violet}/>
      <KpiCard icon="✏️" value="2" label="Marks Pending Submit" delta="Draft mode" accent={C.rose}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
      <Card>
        <CardTitle>Today's Schedule</CardTitle>
        {[["8:30","Class 10-A","Mathematics","Room 12"],["9:30","Class 9-B","Mathematics","Room 8"],
          ["11:30","Class 10-B","Mathematics","Room 12"],["1:30","Class 8-A","Mathematics","Lab 2"]
        ].map(([t,cls,sub,room],i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",
            borderBottom:i<3?`1px solid ${C.border}`:undefined}}>
            <div style={{width:42,flexShrink:0,fontSize:11,fontWeight:700,color:C.teal}}>{t}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{cls}</div>
              <div style={{fontSize:11,color:C.ink3}}>{sub} · {room}</div>
            </div>
            {i===0&&<Badge color="teal">Now</Badge>}
          </div>
        ))}
      </Card>
      <Card>
        <CardTitle>Pending Actions</CardTitle>
        {[
          ["📝","Grade Cell Division Reports","danger","Science · 36 submissions"],
          ["✏️","Submit Math Quiz Marks","warn","Class 10-A · Draft"],
          ["📅","Mark Attendance","teal","Class 9-B · Today"],
          ["💬","3 Student Messages","sky","Reply pending"],
        ].map(([ic,title,color,sub],i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",
            borderBottom:i<3?`1px solid ${C.border}`:undefined}}>
            <span style={{fontSize:18}}>{ic}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{title}</div>
              <div style={{fontSize:11,color:C.ink3}}>{sub}</div>
            </div>
            <Badge color={color}>Action</Badge>
          </div>
        ))}
      </Card>
      <Card>
        <CardTitle>Quick Actions</CardTitle>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[["📚 Upload Material","teal","materials"],["📝 Create Assignment","outline","assignments"],
            ["🧠 Create Quiz","sky","quizzes"],["📅 Mark Attendance","success","attendance"],
            ["✏️ Enter Marks","warn","marks"],["📢 Post Announcement","ghost","announcements"]
          ].map(([label,v,target])=>(
            <Btn key={label} full v={v} onClick={()=>onNav(target)}
              style={{justifyContent:"flex-start",padding:"9px 14px"}}>{label}</Btn>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

/* ─── MY CLASSES ─────────────────────────────────────────────── */
const Classes = () => {
  const classes = [
    {name:"Class 10-A",subject:"Mathematics",students:60,teacher:"Class Teacher",room:"Room 12",time:"8:30 AM"},
    {name:"Class 10-B",subject:"Mathematics",students:58,teacher:"Subject Only",room:"Room 14",time:"11:30 AM"},
    {name:"Class 9-B",subject:"Mathematics",students:55,teacher:"Subject Only",room:"Room 8",time:"9:30 AM"},
    {name:"Class 8-A",subject:"Mathematics",students:52,teacher:"Subject Only",room:"Lab 2",time:"1:30 PM"},
  ];
  return (
    <div className="fade">
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:20}}>
        <KpiCard icon="🎓" value="4" label="Assigned Classes" accent={C.teal}/>
        <KpiCard icon="🧑‍🎓" value="225" label="Total Students" accent={C.forest}/>
        <KpiCard icon="📚" value="1" label="Subject Assigned" accent={C.sky}/>
        <KpiCard icon="👑" value="10-A" label="Class Teacher Of" accent={C.amber}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        {classes.map((c,i)=>(
          <Card key={i} style={{borderTop:`3px solid ${i===0?C.teal:i===1?C.sky:i===2?C.amber:C.forest}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div>
                <div style={{fontFamily:C.fh,fontSize:16,fontWeight:700,color:C.ink}}>{c.name}</div>
                <div style={{fontSize:12,color:C.ink3}}>{c.subject} · {c.room}</div>
              </div>
              {c.teacher==="Class Teacher"&&<Badge color="teal">Class Teacher</Badge>}
            </div>
            <div style={{display:"flex",gap:16,marginBottom:12}}>
              <div><div style={{fontFamily:C.fh,fontSize:20,fontWeight:800,color:C.ink}}>{c.students}</div><div style={{fontSize:11,color:C.ink3}}>Students</div></div>
              <div style={{width:1,background:C.border}}/>
              <div><div style={{fontFamily:C.fh,fontSize:14,fontWeight:700,color:C.teal}}>{c.time}</div><div style={{fontSize:11,color:C.ink3}}>Start Time</div></div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn sz="sm" v="outline">View Students</Btn>
              <Btn sz="sm" v="teal">Mark Attendance</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <CardTitle>Student List — Class 10-A</CardTitle>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Student","Roll No","Attendance","Last Assignment","Grade","Status"].map(h=>(
              <th key={h} style={{padding:"10px 12px",background:C.bg,borderBottom:`1px solid ${C.border}`,
                textAlign:"left",fontSize:11,fontWeight:700,color:C.ink3,
                textTransform:"uppercase",letterSpacing:".4px",whiteSpace:"nowrap"}}>{h}</th>
            ))}</tr></thead>
            <tbody>{[
              ["Arjun Kumar","01","94%","Submitted",<Badge color="success">A+</Badge>,<Badge color="success">Active</Badge>],
              ["Meera Rajan","02","88%","Pending",<Badge color="teal">A</Badge>,<Badge color="success">Active</Badge>],
              ["Rohan Verma","03","76%","Submitted",<Badge color="warn">B+</Badge>,<Badge color="warn">At Risk</Badge>],
              ["Kavitha S","04","96%","Submitted",<Badge color="success">A+</Badge>,<Badge color="success">Active</Badge>],
            ].map(([name,...cols],i)=>(
              <tr key={i} onMouseEnter={e=>[...e.currentTarget.cells].forEach(c=>c.style.background=C.bg)}
                onMouseLeave={e=>[...e.currentTarget.cells].forEach(c=>c.style.background="")}>
                <td style={{padding:"12px 12px",borderBottom:`1px solid ${C.border}`}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <Avatar initials={name.split(" ").map(n=>n[0]).join("")} size={30}/>
                    <span style={{fontWeight:600,fontSize:13}}>{name}</span>
                  </div>
                </td>
                {cols.map((c,j)=><td key={j} style={{padding:"12px 12px",fontSize:13,color:C.ink,borderBottom:`1px solid ${C.border}`}}>{c}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

/* ─── LEARNING MATERIALS ─────────────────────────────────────── */
const Materials = () => {
  const [modal,setModal] = useState(false);
  const [tab,setTab] = useState("All");
  return (
    <div className="fade">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:8}}>
        <TabRow tabs={["All","PDFs","Videos","Notes","Presentations"]} active={tab} onChange={setTab}/>
        <Btn onClick={()=>setModal(true)}>📤 Upload Material</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {[
          {title:"Chapter 5 – Algebra Notes",type:"PDF",size:"2.4 MB",date:"Mar 15",class:"10-A",icon:"📄",color:C.roseL,views:48},
          {title:"Quadratic Equations – Video",type:"Video",size:"180 MB",date:"Mar 12",class:"10-A",icon:"🎬",color:C.tealL,views:62},
          {title:"Practice Questions Set 3",type:"PDF",size:"1.1 MB",date:"Mar 10",class:"All",icon:"📝",color:C.forestL,views:55},
          {title:"Geometry Formulas Sheet",type:"PDF",size:"0.5 MB",date:"Mar 8",class:"9-B",icon:"📊",color:"#EDE9FE",views:40},
          {title:"Chapter 6 – Trigonometry",type:"PDF",size:"3.2 MB",date:"Mar 5",class:"10-B",icon:"📄",color:C.amberL,views:33},
          {title:"Algebra Visual Explainer",type:"Video",size:"95 MB",date:"Mar 3",class:"8-A",icon:"🎬",color:C.skyL,views:28},
        ].map((m,i)=>(
          <Card key={i} style={{transition:"transform .15s,box-shadow .15s"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.08)"}}
            onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}>
            <div style={{width:44,height:44,borderRadius:10,background:m.color,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:12}}>{m.icon}</div>
            <div style={{fontFamily:C.fh,fontSize:14,fontWeight:700,color:C.ink,marginBottom:4}}>{m.title}</div>
            <div style={{fontSize:12,color:C.ink3,marginBottom:12}}>{m.type} · {m.size} · {m.date}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <Badge color="teal">{m.class}</Badge>
              <div style={{fontSize:11,color:C.ink3}}>👁 {m.views} views</div>
            </div>
            <div style={{display:"flex",gap:6,marginTop:12}}>
              <Btn sz="sm" v="ghost" full onClick={()=>alert("Opening preview...")}>Preview</Btn>
              <Btn sz="sm" v="danger" onClick={()=>alert("Deleted")}>🗑</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="Upload Learning Material">
        <Inp label="Material Title" placeholder="e.g. Chapter 5 – Algebra Notes" required/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Subject" as="select"><option>Mathematics</option></Inp>
          <Inp label="Target Class" as="select"><option>All Classes</option><option>Class 10-A</option><option>Class 10-B</option><option>Class 9-B</option><option>Class 8-A</option></Inp>
        </div>
        <Inp label="Material Type" as="select"><option>PDF Document</option><option>Video</option><option>Notes</option><option>Presentation</option><option>Other</option></Inp>
        <Inp label="Topic / Chapter" placeholder="e.g. Chapter 5, Lesson 3"/>
        <div onClick={()=>alert("File picker...")}
          style={{border:`2px dashed ${C.border}`,borderRadius:10,padding:"24px",textAlign:"center",
            marginBottom:14,cursor:"pointer",transition:"border-color .2s"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor=C.teal}
          onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
          <div style={{fontSize:28,marginBottom:6}}>📎</div>
          <div style={{fontWeight:600,color:C.ink2,fontSize:13}}>Drop file or click to upload</div>
          <div style={{fontSize:11,color:C.ink3,marginTop:3}}>PDF, MP4, DOCX, PPT · Max 200MB</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>{alert("Material uploaded!");setModal(false);}}>Upload Material</Btn>
          <Btn v="outline" onClick={()=>setModal(false)}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
};

/* ─── ASSIGNMENTS ────────────────────────────────────────────── */
const Assignments = () => {
  const [tab,setTab] = useState("Active");
  const [modal,setModal] = useState(false);
  const [gradeModal,setGradeModal] = useState(null);
  return (
    <div className="fade">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4,flexWrap:"wrap",gap:8}}>
        <TabRow tabs={["Active","Submitted","Graded","All"]} active={tab} onChange={setTab}/>
        <Btn onClick={()=>setModal(true)}>+ Create Assignment</Btn>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {[
          {title:"Algebra – Chapter 5",class:"Class 10-A",due:"Mar 18",submitted:48,total:60,status:"active",color:C.rose},
          {title:"Cell Division Report",class:"Class 10-A",due:"Mar 20",submitted:36,total:60,status:"active",color:C.amber},
          {title:"Trigonometry Practice",class:"Class 9-B",due:"Mar 22",submitted:12,total:55,status:"active",color:C.sky},
        ].map((a,i)=>(
          <Card key={i} accent={a.color}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10,flexWrap:"wrap",gap:8}}>
              <div>
                <div style={{fontFamily:C.fh,fontSize:15,fontWeight:700,color:C.ink}}>{a.title}</div>
                <div style={{fontSize:12,color:C.ink3}}>{a.class} · Due: {a.due}</div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <Badge color={a.submitted===a.total?"success":"warn"}>{a.submitted}/{a.total} Submitted</Badge>
                <Btn sz="sm" v="teal" onClick={()=>setGradeModal(a)}>Grade Submissions</Btn>
              </div>
            </div>
            <ProgBar pct={Math.round(a.submitted/a.total*100)} color={C.teal}/>
            <div style={{fontSize:11,color:C.ink3,marginTop:4}}>{Math.round(a.submitted/a.total*100)}% submitted</div>
          </Card>
        ))}
      </div>
      <Modal open={modal} onClose={()=>setModal(false)} title="Create New Assignment">
        <Inp label="Assignment Title" placeholder="e.g. Algebra Chapter 5 Exercises" required/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Subject" as="select"><option>Mathematics</option></Inp>
          <Inp label="Assign To" as="select"><option>Class 10-A</option><option>Class 10-B</option><option>Class 9-B</option><option>Class 8-A</option><option>All Classes</option></Inp>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Due Date" type="date"/>
          <Inp label="Max Marks" type="number" placeholder="e.g. 20"/>
        </div>
        <Inp label="Instructions" as="textarea" rows={3} placeholder="Write clear assignment instructions..."/>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>{alert("Assignment created and published to students!");setModal(false);}}>Publish Assignment</Btn>
          <Btn v="outline" onClick={()=>setModal(false)}>Cancel</Btn>
        </div>
      </Modal>
      <Modal open={!!gradeModal} onClose={()=>setGradeModal(null)} title={`Grade: ${gradeModal?.title||""}`} width={580}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Student","Submitted","File","Marks","Feedback","Status"].map(h=>(
              <th key={h} style={{padding:"8px 10px",background:C.bg,borderBottom:`1px solid ${C.border}`,
                textAlign:"left",fontSize:11,fontWeight:700,color:C.ink3,textTransform:"uppercase",letterSpacing:".3px"}}>{h}</th>
            ))}</tr></thead>
            <tbody>{[["Arjun Kumar","Mar 16","algebra_ch5.pdf"],["Meera Rajan","Mar 17","ch5_solutions.pdf"],["Kavitha S","Mar 15","arjun_algebra.pdf"]].map(([name,date,file],i)=>(
              <tr key={i}>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`,fontSize:13,fontWeight:600}}>{name}</td>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`,fontSize:12,color:C.ink3}}>{date}</td>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`}}><span style={{fontSize:11,color:C.teal,cursor:"pointer"}}>{file}</span></td>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`}}><input type="number" placeholder="/20" style={{width:60,padding:"4px 8px",border:`1px solid ${C.border}`,borderRadius:6,fontSize:12,outline:"none"}}/></td>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`}}><input placeholder="Feedback..." style={{width:140,padding:"4px 8px",border:`1px solid ${C.border}`,borderRadius:6,fontSize:12,outline:"none"}}/></td>
                <td style={{padding:"10px",borderBottom:`1px solid ${C.border}`}}><Badge color="success">Graded</Badge></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div style={{display:"flex",gap:8,marginTop:16}}>
          <Btn onClick={()=>{alert("Marks saved!");setGradeModal(null);}}>Save Marks</Btn>
          <Btn v="outline" onClick={()=>setGradeModal(null)}>Close</Btn>
        </div>
      </Modal>
    </div>
  );
};

/* ─── QUIZZES ────────────────────────────────────────────────── */
const Quizzes = () => {
  const [modal,setModal] = useState(false);
  const [tab,setTab] = useState("Upcoming");
  return (
    <div className="fade">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4,flexWrap:"wrap",gap:8}}>
        <TabRow tabs={["Upcoming","Live","Completed"]} active={tab} onChange={setTab}/>
        <Btn onClick={()=>setModal(true)}>+ Create Quiz</Btn>
      </div>
      <div style={{background:`linear-gradient(135deg,${C.teal},${C.tealM})`,borderRadius:14,
        padding:20,color:"#fff",marginBottom:16,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16}}>
        <div>
          <div style={{fontSize:12,opacity:.8,marginBottom:4}}>🔴 LIVE NOW</div>
          <div style={{fontFamily:C.fh,fontSize:18,fontWeight:800,marginBottom:4}}>Mathematics – Chapter 6 Quiz</div>
          <div style={{fontSize:13,opacity:.8}}>Class 10-A · 20 Questions · 30 Minutes · 42 students joined</div>
        </div>
        <Btn v="ghost" onClick={()=>alert("Viewing live results...")}>View Live Results →</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
        {[
          {title:"Algebra Unit Test",class:"Class 10-A",date:"Tomorrow 10:00 AM",questions:25,status:"upcoming"},
          {title:"Trigonometry Assessment",class:"Class 9-B",date:"Mar 20 · 2:00 PM",questions:20,status:"upcoming"},
        ].map((q,i)=>(
          <Card key={i}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><div style={{fontFamily:C.fh,fontSize:14,fontWeight:700,color:C.ink}}>{q.title}</div>
                <div style={{fontSize:12,color:C.ink3}}>{q.class} · {q.date}</div></div>
              <Badge color="warn">Upcoming</Badge>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn sz="sm" v="outline">Edit</Btn>
              <Btn sz="sm" v="teal" onClick={()=>alert("Quiz launched!")}>Launch</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <CardTitle>Completed Quiz Results</CardTitle>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Quiz","Class","Date","Avg Score","Pass Rate","Top Score","Actions"].map(h=>(
              <th key={h} style={{padding:"10px 12px",background:C.bg,borderBottom:`1px solid ${C.border}`,
                textAlign:"left",fontSize:11,fontWeight:700,color:C.ink3,textTransform:"uppercase",letterSpacing:".4px",whiteSpace:"nowrap"}}>{h}</th>
            ))}</tr></thead>
            <tbody>{[
              ["Tamil Quiz – Week 8","10-A","Mar 14","17.2/20","96%","20/20"],
              ["Chapter 5 – Algebra","10-B","Mar 10","15.8/20","88%","20/20"],
              ["Basic Geometry","9-B","Mar 6","16.4/20","92%","19/20"],
            ].map(([q,c,d,avg,pass,top],i)=>(
              <tr key={i} onMouseEnter={e=>[...e.currentTarget.cells].forEach(td=>td.style.background=C.bg)}
                onMouseLeave={e=>[...e.currentTarget.cells].forEach(td=>td.style.background="")}>
                {[q,c,d,avg,<Badge color="success">{pass}</Badge>,top,
                  <Btn sz="sm" v="ghost" onClick={()=>alert("Viewing results...")}>Results</Btn>
                ].map((v,j)=><td key={j} style={{padding:"12px",fontSize:13,color:C.ink,
                  borderBottom:i<2?`1px solid ${C.border}`:"none",whiteSpace:"nowrap"}}>{v}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
      <Modal open={modal} onClose={()=>setModal(false)} title="Create Quiz / Assessment">
        <Inp label="Quiz Title" placeholder="e.g. Chapter 6 – Algebra Quiz" required/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Assign To" as="select"><option>Class 10-A</option><option>Class 10-B</option><option>Class 9-B</option><option>Class 8-A</option></Inp>
          <Inp label="Total Marks" type="number" placeholder="e.g. 20"/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Start Date & Time" type="datetime-local"/>
          <Inp label="Duration (minutes)" type="number" placeholder="e.g. 30"/>
        </div>
        <Inp label="Quiz Type" as="select"><option>Multiple Choice</option><option>True/False</option><option>Short Answer</option><option>Mixed</option></Inp>
        <div style={{background:C.tealL,borderRadius:10,padding:"12px 14px",marginBottom:14,fontSize:13,color:C.teal}}>
          ℹ️ After creating, you can add questions in the quiz editor.
        </div>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>{alert("Quiz created! Add questions in the editor.");setModal(false);}}>Create Quiz</Btn>
          <Btn v="outline" onClick={()=>setModal(false)}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
};

/* ─── ATTENDANCE ─────────────────────────────────────────────── */
const Attendance = () => {
  const [selClass,setSelClass] = useState("10-A");
  const [date,setDate] = useState("2026-03-17");
  const students = [
    {name:"Arjun Kumar",roll:"01",status:"present"},
    {name:"Meera Rajan",roll:"02",status:"absent"},
    {name:"Rohan Verma",roll:"03",status:"present"},
    {name:"Kavitha S","roll":"04",status:"late"},
    {name:"Deepa M","roll":"05",status:"present"},
    {name:"Rahul P","roll":"06",status:"present"},
  ];
  const [attendance,setAttendance] = useState(students.map(s=>s.status));
  const counts = {present:attendance.filter(s=>s==="present").length,
    absent:attendance.filter(s=>s==="absent").length,late:attendance.filter(s=>s==="late").length};
  const toggle = (i,status) => setAttendance(a=>a.map((v,j)=>j===i?status:v));
  const statusColors = {present:[C.forest,C.forestL],absent:[C.rose,C.roseL],late:[C.amber,C.amberL]};
  return (
    <div className="fade">
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:20}}>
        <KpiCard icon="✅" value={counts.present} label="Present Today" accent={C.forest}/>
        <KpiCard icon="❌" value={counts.absent} label="Absent Today" accent={C.rose}/>
        <KpiCard icon="⏰" value={counts.late} label="Late Today" accent={C.amber}/>
        <KpiCard icon="📊" value={`${Math.round(counts.present/(students.length)*100)}%`} label="Today's Rate" accent={C.teal}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
        <Card>
          <div style={{display:"flex",gap:12,marginBottom:18,flexWrap:"wrap"}}>
            <div>
              <label style={{display:"block",fontSize:11,fontWeight:600,color:C.ink2,marginBottom:4,textTransform:"uppercase",letterSpacing:".4px"}}>Class</label>
              <select value={selClass} onChange={e=>setSelClass(e.target.value)}
                style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:13,color:C.ink,background:C.surface,outline:"none"}}>
                <option value="10-A">Class 10-A</option><option value="10-B">Class 10-B</option>
                <option value="9-B">Class 9-B</option><option value="8-A">Class 8-A</option>
              </select>
            </div>
            <div>
              <label style={{display:"block",fontSize:11,fontWeight:600,color:C.ink2,marginBottom:4,textTransform:"uppercase",letterSpacing:".4px"}}>Date</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)}
                style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:13,color:C.ink,background:C.surface,outline:"none"}}/>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {students.map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",
                borderRadius:10,background:C.bg,border:`1px solid ${C.border}`}}>
                <div style={{width:28,height:28,borderRadius:"50%",background:C.tealL,
                  display:"flex",alignItems:"center",justifyContent:"center",fontFamily:C.fh,
                  fontWeight:800,fontSize:11,color:C.teal,flexShrink:0}}>{s.roll}</div>
                <div style={{flex:1,fontSize:13,fontWeight:600,color:C.ink}}>{s.name}</div>
                <div style={{display:"flex",gap:6}}>
                  {["present","absent","late"].map(status=>{
                    const [fc,bg] = statusColors[status];
                    return <button key={status} onClick={()=>toggle(i,status)}
                      style={{padding:"4px 10px",borderRadius:6,border:`1.5px solid ${attendance[i]===status?fc:C.border}`,
                        background:attendance[i]===status?bg:C.surface,color:attendance[i]===status?fc:C.ink3,
                        fontSize:11,fontWeight:700,cursor:"pointer",textTransform:"capitalize",transition:"all .15s"}}>
                      {status.charAt(0).toUpperCase()+status.slice(1)}
                    </button>;
                  })}
                </div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:8,marginTop:16}}>
            <Btn full onClick={()=>alert("Attendance saved successfully!\nAll students marked for today.")}>Save Attendance</Btn>
          </div>
        </Card>
        <Card>
          <CardTitle>Monthly Overview</CardTitle>
          {[["Grade 10-A","94%",C.forest],["Grade 10-B","91%",C.teal],["Grade 9-B","88%",C.amber],["Grade 8-A","85%",C.amber]].map(([cls,pct,color],i)=>(
            <div key={i} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:13,fontWeight:600}}>{cls}</span>
                <span style={{fontSize:13,fontWeight:700,color}}>{pct}</span>
              </div>
              <ProgBar pct={parseInt(pct)} color={color}/>
            </div>
          ))}
          <Divider/>
          <div style={{marginTop:12}}>
            <div style={{fontSize:12,fontWeight:600,color:C.ink2,marginBottom:8}}>STUDENTS AT RISK (&lt;75%)</div>
            {[["Rohan Verma","10-A","72%"],["Sam K","9-B","68%"]].map(([name,cls,pct],i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",
                borderBottom:i===0?`1px solid ${C.border}`:"none"}}>
                <Avatar initials={name.split(" ").map(n=>n[0]).join("")} size={28} color={C.rose} bg={C.roseL}/>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontWeight:600}}>{name}</div>
                  <div style={{fontSize:11,color:C.ink3}}>{cls}</div>
                </div>
                <Badge color="danger">{pct}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ─── STUDENT PERFORMANCE ────────────────────────────────────── */
const Performance = () => {
  const [tab,setTab]=useState("Overview");
  return (
    <div className="fade">
      <TabRow tabs={["Overview","By Student","By Assignment","By Quiz"]} active={tab} onChange={setTab}/>
      {tab==="Overview"&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:20}}>
            <KpiCard icon="🏆" value="A+" label="Class 10-A Avg" accent={C.teal}/>
            <KpiCard icon="📝" value="87%" label="Assignment Submit Rate" accent={C.forest}/>
            <KpiCard icon="🧠" value="89%" label="Quiz Pass Rate" accent={C.sky}/>
            <KpiCard icon="⚠️" value="3" label="Students At Risk" accent={C.rose}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            <Card>
              <CardTitle>Class 10-A — Performance Snapshot</CardTitle>
              {[["Mathematics","88%","A","Mrs. Priya"],["Science","84%","A−","Mr. Rajan"],
                ["English","90%","A+","Ms. Kavya"],["Tamil","92%","A+","Mr. Senthil"]].map(([sub,pct,grade,teacher],i)=>(
                <div key={i} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:13,fontWeight:600}}>{sub}</span>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <Badge color="teal">{grade}</Badge>
                      <span style={{fontSize:12,color:C.ink3}}>{pct}</span>
                    </div>
                  </div>
                  <ProgBar pct={parseInt(pct)} color={C.teal}/>
                </div>
              ))}
            </Card>
            <Card>
              <CardTitle>Top Performers</CardTitle>
              {[["Arjun Kumar","10-A","98%","Rank 1"],["Kavitha S","10-A","96%","Rank 2"],
                ["Meera Rajan","9-B","94%","Rank 1"],["Priya K","10-B","92%","Rank 2"]].map(([name,cls,pct,rank],i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",
                  borderBottom:i<3?`1px solid ${C.border}`:undefined}}>
                  <div style={{width:24,height:24,borderRadius:"50%",background:C.tealL,
                    display:"flex",alignItems:"center",justifyContent:"center",fontFamily:C.fh,
                    fontWeight:800,fontSize:11,color:C.teal}}>{i+1}</div>
                  <Avatar initials={name.split(" ").map(n=>n[0]).join("")} size={32}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600}}>{name}</div>
                    <div style={{fontSize:11,color:C.ink3}}>{cls}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:C.fh,fontSize:14,fontWeight:800,color:C.teal}}>{pct}</div>
                    <div style={{fontSize:10,color:C.ink3}}>{rank}</div>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      )}
      {tab!=="Overview"&&(
        <div style={{textAlign:"center",padding:"60px 0",color:C.ink3,fontSize:14}}>
          📊 {tab} view — detailed analytics coming soon
        </div>
      )}
    </div>
  );
};

/* ─── MARK ENTRY — Full Workflow ─────────────────────────────── */
const MARK_STATUSES = {
  draft:["draft","Draft"],submitted:["submitted","Submitted"],
  correction:["correction","Correction Req."],approved:["approved","Approved"],locked:["locked","Locked"],
};

const MarkEntry = () => {
  const [tab,setTab] = useState("Enter Marks");
  const [corrModal,setCorrModal] = useState(false);
  const [marks,setMarks] = useState([
    {name:"Arjun Kumar",roll:"01",assign:18,quiz:17,exam:96,status:"draft"},
    {name:"Meera Rajan",roll:"02",assign:16,quiz:19,exam:88,status:"submitted"},
    {name:"Rohan Verma",roll:"03",assign:12,quiz:14,exam:72,status:"submitted"},
    {name:"Kavitha S",roll:"04",assign:20,quiz:20,exam:98,status:"locked"},
    {name:"Deepa M",roll:"05",assign:17,quiz:16,exam:84,status:"correction"},
  ]);
  const updateMark = (i,field,val) => setMarks(m=>m.map((r,j)=>j===i?{...r,[field]:val}:r));
  const submitAll = () => {
    setMarks(m=>m.map(r=>r.status==="draft"?{...r,status:"submitted"}:r));
    alert("Marks submitted!\nStatus changed to Submitted. Teacher can no longer edit.");
  };
  return (
    <div className="fade">
      <div style={{background:C.tealL,border:`1px solid ${C.teal}30`,borderRadius:14,
        padding:"14px 18px",marginBottom:16,display:"flex",gap:12,alignItems:"flex-start"}}>
        <div style={{fontSize:20}}>ℹ️</div>
        <div>
          <div style={{fontFamily:C.fh,fontWeight:700,color:C.teal,marginBottom:4}}>Mark Entry Workflow</div>
          <div style={{fontSize:13,color:C.ink2,lineHeight:1.6}}>
            <strong>Draft →</strong> Enter marks freely &nbsp;|&nbsp;
            <strong>Submit →</strong> Marks locked for students to view &nbsp;|&nbsp;
            <strong>Correction →</strong> Request Admin approval to edit &nbsp;|&nbsp;
            <strong>Locked →</strong> Final official record
          </div>
        </div>
      </div>
      <TabRow tabs={["Enter Marks","Status Board","Correction Requests","Audit Log"]} active={tab} onChange={setTab}/>
      {tab==="Enter Marks"&&(
        <Card>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16,flexWrap:"wrap",gap:8}}>
            <div style={{display:"flex",gap:8}}>
              <select style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:13,color:C.ink,background:C.surface,outline:"none"}}>
                <option>Class 10-A</option><option>Class 10-B</option><option>Class 9-B</option>
              </select>
              <select style={{padding:"8px 12px",border:`1.5px solid ${C.border}`,borderRadius:8,fontSize:13,color:C.ink,background:C.surface,outline:"none"}}>
                <option>Half-yearly Exam</option><option>Quarterly</option><option>Annual</option>
              </select>
            </div>
            <div style={{display:"flex",gap:8}}>
              <Btn v="warn" onClick={()=>alert("Saved as draft!")}>💾 Save Draft</Btn>
              <Btn v="teal" onClick={submitAll}>📤 Submit All Marks</Btn>
            </div>
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr>{["Student","Roll","Assignment /20","Quiz /20","Exam /100","Total /140","Grade","Status","Action"].map(h=>(
                <th key={h} style={{padding:"10px 12px",background:C.bg,borderBottom:`1px solid ${C.border}`,
                  textAlign:"left",fontSize:11,fontWeight:700,color:C.ink3,textTransform:"uppercase",letterSpacing:".3px",whiteSpace:"nowrap"}}>{h}</th>
              ))}</tr></thead>
              <tbody>{marks.map((s,i)=>{
                const total = (Number(s.assign)||0)+(Number(s.quiz)||0)+(Number(s.exam)||0);
                const pct = Math.round(total/140*100);
                const grade = pct>=95?"A+":pct>=85?"A":pct>=75?"B+":pct>=65?"B":"C";
                const isDraft = s.status==="draft";
                const isLocked = s.status==="submitted"||s.status==="locked";
                const [stColor,stLabel] = MARK_STATUSES[s.status]||["draft","Draft"];
                return <tr key={i} onMouseEnter={e=>[...e.currentTarget.cells].forEach(c=>c.style.background=C.bg)}
                  onMouseLeave={e=>[...e.currentTarget.cells].forEach(c=>c.style.background="")}>
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`,fontWeight:600,fontSize:13}}>{s.name}</td>
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`,color:C.ink3,fontSize:12}}>{s.roll}</td>
                  {["assign","quiz","exam"].map(field=>(
                    <td key={field} style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`}}>
                      <input type="number" value={s[field]} onChange={e=>isDraft&&updateMark(i,field,e.target.value)}
                        disabled={isLocked||s.status==="correction"}
                        style={{width:60,padding:"5px 8px",border:`1.5px solid ${isDraft?C.teal:C.border}`,
                          borderRadius:6,fontSize:12,outline:"none",
                          background:isLocked?"#F8FAFC":C.surface,
                          color:isLocked?C.ink3:C.ink,cursor:isLocked?"not-allowed":"text"}}/>
                    </td>
                  ))}
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`,fontFamily:C.fh,fontWeight:800,color:C.teal,fontSize:13}}>{total}</td>
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`}}><Badge color={pct>=85?"success":pct>=65?"teal":"warn"}>{grade}</Badge></td>
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`}}><Badge color={stColor}>{stLabel}</Badge></td>
                  <td style={{padding:"10px 12px",borderBottom:`1px solid ${C.border}`}}>
                    {isLocked&&<Btn sz="sm" v="warn" onClick={()=>setCorrModal({name:s.name,idx:i})}>Request Correction</Btn>}
                    {isDraft&&<Badge color="draft">Editing</Badge>}
                    {s.status==="correction"&&<Badge color="correction">Pending</Badge>}
                  </td>
                </tr>;
              })}</tbody>
            </table>
          </div>
        </Card>
      )}
      {tab==="Status Board"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:12}}>
          {Object.entries(MARK_STATUSES).map(([key,[color,label]])=>{
            const count = marks.filter(m=>m.status===key).length;
            return <Card key={key} style={{textAlign:"center",borderTop:`3px solid ${C.teal}`}}>
              <div style={{fontFamily:C.fh,fontSize:28,fontWeight:800,color:C.ink,marginBottom:4}}>{count}</div>
              <Badge color={color}>{label}</Badge>
              <div style={{fontSize:11,color:C.ink3,marginTop:8}}>students</div>
            </Card>;
          })}
        </div>
      )}
      {tab==="Correction Requests"&&(
        <Card>
          <CardTitle>Correction Requests Sent to Admin</CardTitle>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr>{["Student","Subject","Current Mark","Requested Mark","Reason","Status"].map(h=>(
                <th key={h} style={{padding:"10px 12px",background:C.bg,borderBottom:`1px solid ${C.border}`,
                  textAlign:"left",fontSize:11,fontWeight:700,color:C.ink3,textTransform:"uppercase",letterSpacing:".3px"}}>{h}</th>
              ))}</tr></thead>
              <tbody>
                <tr>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`,fontWeight:600}}>Deepa M</td>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`}}>Mathematics</td>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`}}><Badge color="danger">65</Badge></td>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`}}><Badge color="success">75</Badge></td>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`,color:C.ink3,fontSize:12}}>Mark entry mistake during half-yearly</td>
                  <td style={{padding:"12px",borderBottom:`1px solid ${C.border}`}}><Badge color="correction">Pending Admin</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      )}
      {tab==="Audit Log"&&(
        <Card>
          <CardTitle>Mark Audit Trail</CardTitle>
          {[
            ["Mar 17, 3:22 PM","Teacher","Submitted marks for Class 10-A – Half-yearly","Submitted","success"],
            ["Mar 17, 2:45 PM","Teacher","Saved draft marks for Class 10-A","Draft","draft"],
            ["Mar 15, 11:10 AM","Teacher","Requested correction for Deepa M (65→75)","Correction Req.","correction"],
            ["Mar 14, 9:00 AM","Admin","Approved correction for Deepa M","Approved","success"],
          ].map(([time,actor,action,status,color],i)=>(
            <div key={i} style={{display:"flex",gap:14,padding:"10px 0",borderBottom:i<3?`1px solid ${C.border}`:undefined}}>
              <div style={{fontSize:11,color:C.ink3,whiteSpace:"nowrap",minWidth:140}}>{time}</div>
              <div style={{flex:1}}>
                <span style={{fontSize:12,fontWeight:700,color:actor==="Admin"?C.rose:C.teal,marginRight:8}}>{actor}</span>
                <span style={{fontSize:13,color:C.ink}}>{action}</span>
              </div>
              <Badge color={color}>{status}</Badge>
            </div>
          ))}
        </Card>
      )}
      <Modal open={!!corrModal} onClose={()=>setCorrModal(null)} title="Request Mark Correction">
        <div style={{background:C.amberL,border:`1px solid #FCD34D`,borderRadius:10,
          padding:"12px 14px",marginBottom:16,fontSize:13,color:C.amber}}>
          ⚠️ This will lock your edit access and send a correction request to the Admin for approval.
        </div>
        <div style={{marginBottom:14,padding:"12px 14px",background:C.bg,borderRadius:8,fontSize:13}}>
          <strong>Student:</strong> {corrModal?.name}
        </div>
        <Inp label="Current Mark (Incorrect)" type="number" placeholder="e.g. 65"/>
        <Inp label="Correct Mark (Requested)" type="number" placeholder="e.g. 75"/>
        <Inp label="Reason for Correction" as="textarea" rows={3} placeholder="Describe the mistake clearly..." required/>
        <div style={{display:"flex",gap:8}}>
          <Btn v="warn" onClick={()=>{
            setMarks(m=>m.map((r,j)=>j===corrModal.idx?{...r,status:"correction"}:r));
            alert("Correction request sent to Admin!\nYou will be notified once approved.");
            setCorrModal(null);
          }}>Send Correction Request</Btn>
          <Btn v="outline" onClick={()=>setCorrModal(null)}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
};

/* ─── COMMUNICATION ──────────────────────────────────────────── */
const Communication = () => {
  const [selChat,setSelChat] = useState(0);
  const [msg,setMsg] = useState("");
  const [messages,setMessages] = useState([
    {side:"received",text:"Sir/Ma'am, I have a doubt about Chapter 5 Exercise 3.",from:"Arjun Kumar",time:"2:30 PM"},
    {side:"sent",text:"Yes Arjun, tell me what part you're stuck on.",time:"2:32 PM"},
    {side:"received",text:"The quadratic formula step — I'm getting a different answer.",from:"Arjun Kumar",time:"2:33 PM"},
    {side:"sent",text:"Share your working and I'll check where the mistake is.",time:"2:35 PM"},
  ]);
  const chats = [
    {name:"Class 10-A Group",type:"group",icon:"🏫",preview:"Reminder: Exam tomorrow 10 AM",time:"5m",badge:"3"},
    {name:"Arjun Kumar",type:"student",preview:"I have a doubt about Ch5",time:"2h",badge:"1"},
    {name:"Meera Rajan",type:"student",preview:"Assignment submitted",time:"4h"},
    {name:"Rohan Verma",type:"student",preview:"Can you explain exercise 7?",time:"1d",badge:"1"},
    {name:"Class 9-B Group",type:"group",icon:"🏫",preview:"No class tomorrow reminder",time:"2d"},
  ];
  const sendMsg = () => {
    if(!msg.trim()) return;
    setMessages(m=>[...m,{side:"sent",text:msg,time:"Just now"}]);
    setMsg("");
  };
  return (
    <div className="fade" style={{height:"calc(100vh - 120px)",display:"grid",gridTemplateColumns:"280px 1fr",gap:16}}>
      <div style={{background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,
        overflow:"hidden",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"14px 14px 10px",borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontFamily:C.fh,fontSize:14,fontWeight:700,color:C.ink,marginBottom:8}}>Messages</div>
          <input placeholder="🔍  Search..." style={{width:"100%",padding:"7px 11px",
            border:`1px solid ${C.border}`,borderRadius:8,fontSize:12,outline:"none"}}/>
        </div>
        <div style={{flex:1,overflowY:"auto"}}>
          {chats.map((c,i)=>(
            <div key={i} onClick={()=>setSelChat(i)}
              style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",cursor:"pointer",
                borderBottom:`1px solid ${C.border}`,transition:"background .15s",
                background:selChat===i?C.tealL:"transparent"}}
              onMouseEnter={e=>selChat!==i&&(e.currentTarget.style.background=C.bg)}
              onMouseLeave={e=>selChat!==i&&(e.currentTarget.style.background="transparent")}>
              {c.type==="group"
                ?<div style={{width:38,height:38,borderRadius:"50%",background:C.tealL,
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{c.icon}</div>
                :<Avatar initials={c.name.split(" ").map(n=>n[0]).join("")} size={38}/>}
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:700,color:C.ink}}>{c.name}</div>
                <div style={{fontSize:12,color:C.ink3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",marginTop:2}}>{c.preview}</div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                <div style={{fontSize:11,color:C.ink3}}>{c.time}</div>
                {c.badge&&<span style={{background:C.teal,color:"#fff",fontSize:10,fontWeight:700,
                  minWidth:16,height:16,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px"}}>{c.badge}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{background:C.surface,borderRadius:14,border:`1px solid ${C.border}`,
        display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"12px 18px",borderBottom:`1px solid ${C.border}`,
          display:"flex",alignItems:"center",gap:12}}>
          <Avatar initials={chats[selChat].name.split(" ").map(n=>n[0]).join("")} size={38}/>
          <div style={{flex:1}}>
            <div style={{fontFamily:C.fh,fontWeight:700,fontSize:15,color:C.ink}}>{chats[selChat].name}</div>
            <div style={{fontSize:12,color:C.ink3}}>{chats[selChat].type==="group"?"Class Group · 60 members":"Student · Class 10-A · Online"}</div>
          </div>
          <Btn sz="sm" v="ghost">📞 Call</Btn>
          <Btn sz="sm" v="ghost">📎 Files</Btn>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:16,background:"#F8FAFC",display:"flex",flexDirection:"column",gap:10}}>
          {messages.map((m,i)=>(
            <div key={i} style={{alignSelf:m.side==="sent"?"flex-end":"flex-start",maxWidth:"60%"}}>
              {m.from&&<div style={{fontSize:11,fontWeight:700,color:C.teal,marginBottom:3}}>{m.from}</div>}
              <div style={{padding:"10px 14px",borderRadius:12,fontSize:14,lineHeight:1.5,
                background:m.side==="sent"?C.teal:C.surface,
                color:m.side==="sent"?"#fff":C.ink,
                border:m.side==="sent"?"none":`1px solid ${C.border}`,
                borderBottomRightRadius:m.side==="sent"?4:12,
                borderBottomLeftRadius:m.side==="received"?4:12}}>
                {m.text}
                <div style={{fontSize:10,opacity:.65,marginTop:4,textAlign:"right"}}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{padding:"12px 16px",borderTop:`1px solid ${C.border}`,display:"flex",gap:10}}>
          <input value={msg} onChange={e=>setMsg(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&sendMsg()}
            placeholder="Type a message..." style={{flex:1,padding:"10px 14px",
              border:`1.5px solid ${C.border}`,borderRadius:24,fontSize:14,outline:"none"}}/>
          <button onClick={sendMsg}
            style={{width:40,height:40,borderRadius:"50%",background:C.teal,border:"none",
              color:"#fff",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>➤</button>
        </div>
      </div>
    </div>
  );
};

/* ─── ANNOUNCEMENTS ──────────────────────────────────────────── */
const Announcements = () => {
  const [title,setTitle]=useState(""); const [body,setBody]=useState("");
  return (
    <div className="fade" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <Card>
        <CardTitle>Post Class Announcement</CardTitle>
        <div style={{background:C.tealL,borderRadius:10,padding:"11px 14px",marginBottom:16,fontSize:13,color:C.teal}}>
          📢 Announcements are sent to students in your assigned classes only.
        </div>
        <Inp label="Title" placeholder="Announcement title" value={title} onChange={e=>setTitle(e.target.value)} required/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Inp label="Target Class" as="select"><option>All My Classes</option><option>Class 10-A</option><option>Class 10-B</option><option>Class 9-B</option><option>Class 8-A</option></Inp>
          <Inp label="Priority" as="select"><option>Normal</option><option>Important</option><option>Urgent</option></Inp>
        </div>
        <Inp label="Message" as="textarea" rows={4} placeholder="Write your message to students..." value={body} onChange={e=>setBody(e.target.value)}/>
        <div style={{display:"flex",gap:8}}>
          <Btn onClick={()=>{alert("Announcement posted to students!");setTitle("");setBody("");}}>📢 Post Announcement</Btn>
          <Btn v="outline">Save Draft</Btn>
        </div>
      </Card>
      <Card>
        <CardTitle>My Posted Announcements</CardTitle>
        {[
          {title:"Exam Tomorrow at 10 AM",class:"Class 10-A",time:"Today 3:00 PM",priority:"urgent"},
          {title:"Assignment Deadline Extended",class:"All Classes",time:"Mar 15",priority:"normal"},
          {title:"Chapter 6 notes uploaded",class:"Class 10-A",time:"Mar 14",priority:"normal"},
          {title:"Lab session rescheduled",class:"Class 9-B",time:"Mar 12",priority:"important"},
        ].map((a,i)=>(
          <div key={i} style={{padding:"11px 0",borderBottom:i<3?`1px solid ${C.border}`:undefined}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
              <div style={{fontSize:13,fontWeight:700,color:C.ink,flex:1}}>{a.title}</div>
              <Badge color={a.priority==="urgent"?"danger":a.priority==="important"?"warn":"teal"}>
                {a.priority.charAt(0).toUpperCase()+a.priority.slice(1)}
              </Badge>
            </div>
            <div style={{fontSize:12,color:C.ink3}}>{a.class} · {a.time}</div>
          </div>
        ))}
      </Card>
    </div>
  );
};

/* ═════════════════ ROOT APP ═════════════════════════════════════ */
export default function TeacherApp() {
  const [stage,setStage] = useState("loader");
  const [page,setPage] = useState("dashboard");

  const pages = {
    dashboard:<Dashboard onNav={setPage}/>,
    classes:<Classes/>,
    materials:<Materials/>,
    assignments:<Assignments/>,
    quizzes:<Quizzes/>,
    attendance:<Attendance/>,
    performance:<Performance/>,
    marks:<MarkEntry/>,
    communication:<Communication/>,
    announcements:<Announcements/>,
  };

  if(stage==="loader") return <><FontStyle/><Loader onDone={()=>setStage("login")}/></>;
  if(stage==="login") return <><FontStyle/><Login onLogin={()=>setStage("app")}/></>;

  return (
    <>
      <FontStyle/>
      <div style={{display:"flex",minHeight:"100vh"}}>
        <Sidebar active={page} onNav={setPage} onLogout={()=>setStage("login")}/>
        <div style={{marginLeft:252,flex:1,display:"flex",flexDirection:"column",minHeight:"100vh"}}>
          <Topbar page={page}/>
          <div style={{flex:1,padding:28,background:C.bg}}>
            {pages[page]||<div style={{textAlign:"center",paddingTop:80,color:C.ink3}}>Page not found</div>}
          </div>
        </div>
      </div>
    </>
  );
}
