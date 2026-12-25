/* BackdoorForums static browser demo.
   Data and demo accounts live only in this browser's localStorage.
   This is not production authentication or a multi-user server. */
(() => {
'use strict';
const KEY='backdoorforums.static.v1';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=v=>new Date(v).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const shortDate=v=>new Date(v).toLocaleDateString();
const id=()=>Math.random().toString(36).slice(2,10);
const now=()=>new Date().toISOString();
const seed=()=>({
 users:[],session:null,
 forums:[
  {id:'ann',name:'Announcements',category:'Start Here',description:'Board news, changes, maintenance and community notices.',icon:'!',threads:[]},
  {id:'general',name:'General Discussion',category:'Community',description:'Talk, ask questions and meet the people behind the handles.',icon:'//',threads:[]},
  {id:'feedback',name:'Forum Feedback',category:'Community',description:'Suggestions, site issues and constructive feedback.',icon:'?',threads:[]},
  {id:'web',name:'Web Security',category:'Security Research',description:'Application security, testing methodology and responsible disclosure.',icon:'<>',threads:[]},
  {id:'network',name:'Network Security',category:'Security Research',description:'Protocols, infrastructure, packet analysis and defense.',icon:'↔',threads:[]},
  {id:'re',name:'Reverse Engineering',category:'Security Research',description:'Software internals, debugging, interoperability and analysis.',icon:'0x',threads:[]},
  {id:'linux',name:'Linux & Systems',category:'Security Research',description:'Linux, operating systems, hardening and administration.',icon:'$_',threads:[]},
  {id:'dev',name:'Programming & Development',category:'Development',description:'Code, automation, open source and project feedback.',icon:'{}',threads:[]},
  {id:'ctf',name:'CTFs & Labs',category:'Practice',description:'Authorized practice environments, challenges and write-ups.',icon:'[*]',threads:[]},
  {id:'privacy',name:'Privacy & OPSEC',category:'Privacy',description:'Threat modeling, privacy tools and safer computing.',icon:'#',threads:[]},
  {id:'resources',name:'Tools & Resources',category:'Resources',description:'Useful software, references, books and learning material.',icon:'+',threads:[]}
 ],
 threads:[],posts:[],messages:[],bookmarks:[],reactions:[],reports:[]
});
let db=load();
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.forums)&&Array.isArray(x.threads))return x}catch(e){}return seed()}
function save(){localStorage.setItem(KEY,JSON.stringify(db))}
function user(){const u=db.users.find(x=>x.id===db.session)||null;return u?.banned?null:u}
function forum(fid){return db.forums.find(x=>x.id===fid)}
function author(uid){return db.users.find(x=>x.id===uid)||{username:'unknown',display:'Unknown'}}
function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2300)}
function go(route){location.hash=route}
function route(){return (location.hash.slice(1)||'home').split('/')}
function nav(){
 const u=user(),links=[['home','Home'],['forums','Forums'],['search','Search']];
 if(u)links.push(['messages','Messages'],['bookmarks','Saved'],['profile','Profile']);
 if(u?.role==='admin')links.push(['admin','Moderate']);
 links.push([u?'logout':'login',u?'Sign out':'Sign in']);
 if(!u)links.push(['register','Join']);
 const markup=links.map(([r,t])=>r==='logout'?'<button class="nav-link" data-action="logout">Sign out</button>':`<a class="nav-link ${route()[0]===r?'active':''}" href="#${r}">${t}</a>`).join('');
 $('#desktopNav').innerHTML=(u?`<span class="nav-user">@${esc(u.username)}</span>`:'')+markup;
 $('#mobileNav').innerHTML=markup;
}
function pageHead(kicker,title,sub,action=''){return `<div class="page-head"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p class="subtext">${sub}</p></div>${action}</div>`}
function section(title,content,meta=''){return `<section class="section"><div class="section-head"><h2>${title}</h2><span>${meta}</span></div>${content}</section>`}
function stats(){return `<div class="stat-strip"><div class="stat-box"><strong>${db.users.length}</strong><span>members</span></div><div class="stat-box"><strong>${db.threads.length}</strong><span>threads</span></div><div class="stat-box"><strong>${db.posts.length}</strong><span>posts</span></div></div>`}
function side(){return `<aside class="side-col"><section class="side-card"><h3>Board information</h3><div class="side-body"><p>Independent discussion for security research, development and privacy.</p><p><span class="tag tag-red">OPEN COMMUNITY</span><span class="tag">STATIC DEMO</span></p></div></section><section class="side-card"><h3>Keep it simple</h3><div class="side-body"><div class="rule-line"><span class="rule-no">01</span><span>Don't spam.</span></div><div class="rule-line"><span class="rule-no">02</span><span>Don't compromise the site or other people's systems.</span></div><p style="margin-top:10px">Use authorized labs and testing environments. No stolen data, malware trading or unauthorized access.</p></div></section>${section('Board stats',stats())}</aside>`}
function forumRow(f){const ts=db.threads.filter(t=>t.forumId===f.id);const last=ts.sort((a,b)=>b.updated.localeCompare(a.updated))[0];return `<a class="forum-row" href="#forum/${f.id}"><div class="forum-main"><span class="forum-icon">${esc(f.icon)}</span><div><span class="forum-title">${esc(f.name)}</span><div class="forum-desc">${esc(f.description)}</div></div></div><div class="forum-stat">${ts.length} threads</div><div class="forum-last">${last?`<b>${esc(last.title)}</b>${date(last.updated)}`:'No activity yet'}</div></a>`}
function threadRow(t){const f=forum(t.forumId),u=author(t.userId),count=db.posts.filter(p=>p.threadId===t.id).length-1;return `<div class="thread-row"><div><a class="thread-title" href="#thread/${t.id}">${t.locked?'<span class="tag">LOCKED</span>':''}${esc(t.title)}</a><div class="thread-meta"><a href="#forum/${t.forumId}">${esc(f?.name||'Forum')}</a> · by <a href="#member/${u.username}">@${esc(u.username)}</a> · ${date(t.created)}</div></div><span class="thread-count">${Math.max(0,count)} replies</span></div>`}
function home(){
 const cats=[...new Set(db.forums.map(f=>f.category))];
 const forums=cats.map(c=>section(c.toUpperCase(),db.forums.filter(f=>f.category===c).map(forumRow).join(''),'')).join('');
 const latest=[...db.threads].sort((a,b)=>b.updated.localeCompare(a.updated)).slice(0,6);
 $('#app').innerHTML=`<section class="hero"><div><div class="hero-tag">INDEPENDENT SECURITY COMMUNITY</div><h1>BackdoorForums<span style="color:var(--red2)">.</span></h1><p>A place for security research, reverse engineering, development, CTFs and privacy. Share knowledge. Build things. Keep it authorized.</p></div><div class="hero-actions"><a class="btn btn-primary" href="#forums">Browse forums ↗</a><a class="btn btn-quiet" href="#register">Create account</a></div></section><div class="layout"><div class="main-col">${section('Latest discussions',latest.length?latest.map(threadRow).join(''):'<div class="empty">No discussions yet. Start the first one.</div>',`${db.threads.length} total`)}${forums}</div>${side()}</div>`;
}
function forumsPage(){
 const groups=[...new Set(db.forums.map(f=>f.category))];
 $('#app').innerHTML=pageHead('THE BOARD','Forums','Browse all discussion areas.')+`<div class="layout"><div class="main-col">${groups.map(c=>section(c.toUpperCase(),db.forums.filter(f=>f.category===c).map(forumRow).join(''))).join('')}</div>${side()}</div>`;
}
function forumPage(fid){
 const f=forum(fid);if(!f){$('#app').innerHTML='<div class="empty">Forum not found.</div>';return}
 const ts=db.threads.filter(t=>t.forumId===fid).sort((a,b)=>b.updated.localeCompare(a.updated));
 const action=user()?'<button class="btn btn-primary" data-action="new-thread">＋ New thread</button>':'<a class="btn btn-primary" href="#login">Sign in to post</a>';
 $('#app').innerHTML=pageHead(esc(f.category),esc(f.name),esc(f.description),action)+section('Discussions',ts.length?ts.map(threadRow).join(''):'<div class="empty">Nothing posted here yet.</div>',`${ts.length} threads`);
}
function threadPage(tid){
 const t=db.threads.find(x=>x.id===tid);if(!t){$('#app').innerHTML='<div class="empty">Thread not found.</div>';return}
 const f=forum(t.forumId),posts=db.posts.filter(p=>p.threadId===tid).sort((a,b)=>a.created.localeCompare(b.created));
 const saved=user()&&db.bookmarks.some(x=>x.userId===user().id&&x.threadId===tid);
 const reactions=['like','useful','interesting'].map(kind=>{const n=db.reactions.filter(x=>x.threadId===tid&&x.kind===kind).length,active=user()&&db.reactions.some(x=>x.threadId===tid&&x.kind===kind&&x.userId===user().id);return `<button class="btn btn-small ${active?'btn-primary':''}" data-action="react" data-kind="${kind}">${kind} · ${n}</button>`}).join('');
 $('#app').innerHTML=pageHead(esc(f?.name||'Forum'),esc(t.title),`Started by @${esc(author(t.userId).username)} · ${date(t.created)}`)+`<section class="section"><div class="section-head"><h2>Thread</h2><span>${posts.length} POSTS</span></div>${posts.map(p=>{const u=author(p.userId);return `<article class="post"><div><a class="post-author" href="#member/${u.username}">@${esc(u.username)}</a><div class="post-date">${date(p.created)} ${p.edited?'· edited':''}</div></div><div><div class="post-body">${esc(p.body)}</div>${user()? `<div class="post-actions"><button class="btn btn-small btn-quiet" data-action="report" data-id="${p.id}">Report</button>${(user().id===p.userId||user().role==="admin")?'<button class="btn btn-small btn-quiet" data-action="edit-post" data-id="'+p.id+'">Edit</button><button class="btn btn-small btn-quiet danger" data-action="delete-post" data-id="'+p.id+'">Delete</button>':''}</div>`:''}</div></article>`}).join('')}</section>${user()? `<div class="toolbar" style="margin:12px 0 20px"><button class="btn ${saved?'btn-primary':'btn-quiet'}" data-action="bookmark">${saved?'★ Saved':'☆ Save thread'}</button>${reactions}</div>${t.locked?'<div class="empty">This thread is locked.</div>':`<section class="section"><div class="section-head"><h2>Reply</h2><span>BE CONSTRUCTIVE</span></div><form id="replyForm" style="padding:14px"><textarea name="body" maxlength="10000" required placeholder="Write a reply…"></textarea><div class="toolbar" style="justify-content:flex-end;margin-top:9px"><button class="btn btn-primary">Post reply</button></div></form></section>`}`: '<p class="subtext">Sign in to reply, react or save this thread.</p>'}`;
}
function authPage(kind){
 const reg=kind==='register';
 $('#app').innerHTML=`<div style="max-width:480px;margin:25px auto"><div class="eyebrow">MEMBER ACCESS</div><h1 style="font-size:25px;margin:5px 0 4px">${reg?'Create an account':'Welcome back'}</h1><p class="subtext" style="margin-bottom:17px">${reg?'Pick a handle and join the discussion.':'Sign in to your local demo account.'}</p><section class="section"><form id="authForm" class="form-grid" style="padding:17px"><label><span class="form-label">Username</span><input class="field" name="username" required minlength="3" maxlength="24" pattern="[A-Za-z0-9_]+" autocomplete="username"></label>${reg?'<label><span class="form-label">Display name (optional)</span><input class="field" name="display" maxlength="32" placeholder="How you appear on the board"></label>':''}<label><span class="form-label">Password</span><input class="field" name="password" type="password" required minlength="8" autocomplete="${reg?'new-password':'current-password'}"></label><div class="form-note">Demo accounts are stored only in this browser. Do not use a real password.</div><button class="btn btn-primary">${reg?'Create account':'Sign in'}</button><div id="authError" class="form-error"></div></form></section><p class="subtext">${reg?'Already have an account? <a href="#login">Sign in</a>':'New here? <a href="#register">Create an account</a>'}</p></div>`;
 $('#authForm').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const name=d.username.trim().toLowerCase();if(reg){if(db.users.some(x=>x.username===name))return $('#authError').textContent='That username is already taken.';const u={id:id(),username:name,display:d.display.trim()||name,password:d.password,bio:'',role:db.users.length===0?'admin':'member',banned:false,created:now()};db.users.push(u);db.session=u.id;save();toast('Account created');go('home')}else{const u=db.users.find(x=>x.username===name&&x.password===d.password);if(!u)return $('#authError').textContent='Incorrect username or password.';db.session=u.id;save();toast('Signed in');go('home')}});
}
function profilePage(name){
 const u=db.users.find(x=>x.username===name)||user();if(!u){$('#app').innerHTML='<div class="empty">Member not found.</div>';return}
 const own=user()?.id===u.id,threads=db.threads.filter(t=>t.userId===u.id).sort((a,b)=>b.created.localeCompare(a.created));
 $('#app').innerHTML=pageHead('MEMBER PROFILE',esc(u.display),`@ ${esc(u.username)} · Joined ${shortDate(u.created)}`)+`<section class="section"><div class="profile-head"><div class="avatar">${esc(u.username.slice(0,1).toUpperCase())}</div><div><div class="post-author">${esc(u.display)}</div><div class="post-date">@${esc(u.username)}</div></div></div><div class="profile-bio">${esc(u.bio||'No profile bio yet.')}</div>${own?'<form id="bioForm" style="padding:0 18px 18px"><label><span class="form-label">Display name</span><input class="field" name="display" maxlength="32" value="'+esc(u.display)+'"></label><label><span class="form-label">About you</span><textarea name="bio" maxlength="500">'+esc(u.bio)+'</textarea></label><button class="btn btn-primary">Save profile</button></form>':user()?'<div style="padding:0 18px 18px"><button class="btn btn-quiet" data-action="message-user" data-user="'+esc(u.username)+'">Send message</button></div>':''}</section>${section('Recent threads',threads.length?threads.map(threadRow).join(''):'<div class="empty">No threads yet.</div>')}`;
 $('#bioForm')?.addEventListener('submit',e=>{e.preventDefault();u.display=e.target.display.value.trim()||u.username;u.bio=e.target.bio.value.trim();save();toast('Profile updated');render()});
}
function searchPage(q=''){
 $('#app').innerHTML=pageHead('FIND SOMETHING','Search','Search thread titles and post content.')+`<section class="section"><form id="searchForm" class="search" style="padding:13px"><input class="field" name="q" value="${esc(q)}" placeholder="Search discussions…" minlength="2"><button class="btn btn-primary">Search</button></form><div id="searchResults"></div></section>`;
 const run=()=>{const term=$('#searchForm [name=q]').value.trim().toLowerCase();if(term.length<2)return;const hits=db.threads.filter(t=>t.title.toLowerCase().includes(term)||db.posts.some(p=>p.threadId===t.id&&p.body.toLowerCase().includes(term)));$('#searchResults').innerHTML=hits.length?hits.map(threadRow).join(''):'<div class="empty">No matches found.</div>'};
 $('#searchForm').addEventListener('submit',e=>{e.preventDefault();run()});if(q){$('#searchForm').dispatchEvent(new Event('submit',{cancelable:true}))}
}
function bookmarksPage(){
 const u=user();if(!u){go('login');return}
 const ids=db.bookmarks.filter(x=>x.userId===u.id).map(x=>x.threadId),ts=ids.map(tid=>db.threads.find(t=>t.id===tid)).filter(Boolean);
 $('#app').innerHTML=pageHead('YOUR READING LIST','Saved threads','Discussions you bookmarked.')+section('Bookmarks',ts.length?ts.map(threadRow).join(''):'<div class="empty">No saved threads yet.</div>');
}
function messagesPage(target=''){
 const u=user();if(!u){go('login');return}
 const others=[...new Set(db.messages.filter(m=>m.from===u.id||m.to===u.id).map(m=>m.from===u.id?m.to:m.from))].map(uid=>db.users.find(x=>x.id===uid)).filter(Boolean);
 if(target&&!others.some(x=>x.username===target)){const found=db.users.find(x=>x.username===target);if(found&&found.id!==u.id)others.unshift(found)}
 const active=target||others[0]?.username||'';
 $('#app').innerHTML=pageHead('PRIVATE','Messages','One-to-one conversations stored locally in this browser.')+`<div class="message-layout"><section class="section"><div class="section-head"><h2>Conversations</h2></div>${others.length?others.map(x=>`<a class="conversation ${x.username===active?'active':''}" href="#messages/${x.username}">@${esc(x.username)}<small>${esc([...db.messages].reverse().find(m=>(m.from===u.id&&m.to===x.id)||(m.from===x.id&&m.to===u.id))?.body||'Start a conversation')}</small></a>`).join(''):'<div class="empty">No conversations.</div>'}<form id="newChat" style="padding:12px;border-top:1px solid var(--line)"><label><span class="form-label">New conversation · username</span><input class="field" name="username" required placeholder="username"></label><button class="btn btn-quiet btn-small">Open</button></form></section><section class="section"><div class="section-head"><h2>${active?'@'+esc(active):'Select a conversation'}</h2><span>LOCAL DEMO</span></div><div class="message-list" id="messageList"></div>${active?`<form id="sendMessage" class="message-compose"><textarea name="body" maxlength="4000" required placeholder="Write a message…"></textarea><button class="btn btn-primary">Send</button></form>`:''}</section></div>`;
 const other=db.users.find(x=>x.username===active);
 if(other){const msgs=db.messages.filter(m=>(m.from===u.id&&m.to===other.id)||(m.from===other.id&&m.to===u.id));$('#messageList').innerHTML=msgs.length?msgs.map(m=>`<div class="message-bubble ${m.from===u.id?'mine':''}">${esc(m.body)}<time>${date(m.created)}</time></div>`).join(''):'<div class="empty">No messages yet. Say hello.</div>'}
 $('#newChat').addEventListener('submit',e=>{e.preventDefault();const n=e.target.username.value.trim().toLowerCase();if(!db.users.some(x=>x.username===n)||n===u.username)return toast('Member not found.');go('messages/'+n)});
 $('#sendMessage')?.addEventListener('submit',e=>{e.preventDefault();const body=e.target.body.value.trim();if(!body)return;db.messages.push({id:id(),from:u.id,to:other.id,body,created:now()});save();messagesPage(other.username)});
}
function adminPage(){
 const u=user();if(!u||u.role!=='admin'){$('#app').innerHTML='<div class="empty">Moderator access is only available to the first local demo account.</div>';return}
 const reports=db.reports.filter(x=>!x.resolved);
 const reportRows=reports.map(r=>{const p=db.posts.find(x=>x.id===r.postId),who=p&&author(p.userId);return '<div class="thread-row"><div><b class="thread-title">'+esc(who?.username||'Removed post')+'</b><div class="thread-meta">'+esc(r.reason)+' · '+date(r.created)+'</div><div class="thread-meta">'+esc(p?.body||'Post no longer exists')+'</div></div><div class="toolbar"><button class="btn btn-small btn-quiet" data-action="resolve-report" data-id="'+r.id+'">Resolve</button>'+(p?'<button class="btn btn-small btn-quiet danger" data-action="delete-post" data-id="'+p.id+'">Delete post</button>':'')+'</div></div>'}).join('');
 const threadRows=db.threads.map(t=>'<div class="thread-row"><div><a class="thread-title" href="#thread/'+t.id+'">'+esc(t.title)+'</a><div class="thread-meta">@'+esc(author(t.userId).username)+' · '+(t.locked?'locked':'open')+'</div></div><div class="toolbar"><button class="btn btn-small btn-quiet" data-action="toggle-lock" data-id="'+t.id+'">'+(t.locked?'Unlock':'Lock')+'</button><button class="btn btn-small btn-quiet danger" data-action="delete-thread" data-id="'+t.id+'">Delete</button></div></div>').join('');
 const memberRows=db.users.map(x=>'<div class="thread-row"><div><b class="thread-title">@'+esc(x.username)+'</b><div class="thread-meta">'+esc(x.display)+' · '+x.role+' · '+(x.banned?'banned':'active')+'</div></div><button class="btn btn-small btn-quiet" data-action="toggle-ban" data-id="'+x.id+'" '+(x.id===u.id?'disabled':'')+'>'+(x.banned?'Unban':'Ban')+'</button></div>').join('');
 $('#app').innerHTML=pageHead('LOCAL DEMO CONTROLS','Moderation','These controls affect only data stored in this browser.')+'<div class="stat-strip" style="margin-bottom:14px"><div class="stat-box"><strong>'+db.users.filter(x=>!x.banned).length+'</strong><span>active members</span></div><div class="stat-box"><strong>'+db.threads.length+'</strong><span>threads</span></div><div class="stat-box"><strong>'+db.posts.length+'</strong><span>posts</span></div><div class="stat-box"><strong>'+reports.length+'</strong><span>open reports</span></div></div>'+section('Open reports',reportRows||'<div class="empty">No open reports.</div>')+section('Manage threads',threadRows||'<div class="empty">No threads yet.</div>')+section('Members',memberRows);
}
function render(){
 nav();const [r,arg]=route();
 if(r==='home')home();else if(r==='forums')forumsPage();else if(r==='forum')forumPage(arg);else if(r==='thread')threadPage(arg);else if(r==='login'||r==='register')authPage(r);else if(r==='profile')profilePage(arg);else if(r==='member')profilePage(arg);else if(r==='search')searchPage(arg||'');else if(r==='bookmarks')bookmarksPage();else if(r==='messages')messagesPage(arg||'');else if(r==='admin')adminPage();else if(r==='logout'){db.session=null;save();go('home')}else home();
}
function modal(title,body){$('#modalRoot').innerHTML=`<div class="modal-backdrop" data-action="dismiss"><section class="modal"><div class="modal-head"><h2>${title}</h2><button class="close" data-action="close">×</button></div>${body}</section></div>`}
function closeModal(){$('#modalRoot').innerHTML=''}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-action]');if(!a)return;const act=a.dataset.action;
 if(act==='logout'){db.session=null;save();toast('Signed out');render();return}
 if(act==='close'||(act==='dismiss'&&e.target===a)){closeModal();return}
 if(act==='new-thread'){const f=forum(route()[1]);modal('Start a thread',`<form id="newThreadForm" class="form-grid"><label><span class="form-label">Title</span><input class="field" name="title" maxlength="160" required></label><label><span class="form-label">Message</span><textarea name="body" maxlength="10000" required></textarea></label><button class="btn btn-primary">Publish thread</button><div class="form-note">Posting in ${esc(f?.name||'this forum')}.</div></form>`);$('#newThreadForm').addEventListener('submit',ev=>{ev.preventDefault();const t={id:id(),forumId:f.id,userId:user().id,title:ev.target.title.value.trim(),created:now(),updated:now(),locked:false};db.threads.push(t);db.posts.push({id:id(),threadId:t.id,userId:user().id,body:ev.target.body.value.trim(),created:now(),edited:false});save();closeModal();toast('Thread published');go('thread/'+t.id)});return}
 if(act==='bookmark'){const tid=route()[1],u=user(),i=db.bookmarks.findIndex(x=>x.userId===u.id&&x.threadId===tid);if(i>=0)db.bookmarks.splice(i,1);else db.bookmarks.push({userId:u.id,threadId:tid});save();render();return}
 if(act==='react'){const tid=route()[1],u=user(),kind=a.dataset.kind,i=db.reactions.findIndex(x=>x.userId===u.id&&x.threadId===tid&&x.kind===kind);if(i>=0)db.reactions.splice(i,1);else db.reactions.push({userId:u.id,threadId:tid,kind});save();render();return}
 if(act==='edit-post'){const p=db.posts.find(x=>x.id===a.dataset.id);if(!p||(!user()||user().id!==p.userId&&user().role!=='admin'))return;modal('Edit post','<form id="editPostForm" class="form-grid"><textarea name="body" maxlength="10000" required>'+esc(p.body)+'</textarea><button class="btn btn-primary">Save changes</button></form>');$('#editPostForm').addEventListener('submit',ev=>{ev.preventDefault();p.body=ev.target.body.value.trim();p.edited=true;save();closeModal();render();toast('Post updated')});return}
 if(act==='report'){if(!user())return go('login');modal('Report post',`<form id="reportForm" class="form-grid"><p class="subtext">Tell the moderators what needs attention.</p><textarea name="reason" maxlength="500" required placeholder="Reason for report…"></textarea><button class="btn btn-primary">Submit report</button></form>`);$('#reportForm').addEventListener('submit',ev=>{ev.preventDefault();db.reports.push({id:id(),postId:a.dataset.id,by:user().id,reason:ev.target.reason.value,created:now()});save();closeModal();toast('Report submitted')});return}
 if(act==='message-user'){go('messages/'+a.dataset.user);return}
 if(act==='resolve-report'){if(user()?.role!=='admin')return;const r=db.reports.find(x=>x.id===a.dataset.id);if(r)r.resolved=true;save();render();return}
 if(act==='toggle-lock'){if(user()?.role!=='admin')return;const t=db.threads.find(x=>x.id===a.dataset.id);if(t)t.locked=!t.locked;save();render();return}
 if(act==='delete-thread'){if(user()?.role!=='admin'||!confirm('Delete this thread and all its posts?'))return;const tid=a.dataset.id;db.threads=db.threads.filter(x=>x.id!==tid);db.posts=db.posts.filter(x=>x.threadId!==tid);db.bookmarks=db.bookmarks.filter(x=>x.threadId!==tid);db.reactions=db.reactions.filter(x=>x.threadId!==tid);save();render();toast('Thread deleted');return}
 if(act==='toggle-ban'){if(user()?.role!=='admin')return;const target=db.users.find(x=>x.id===a.dataset.id);if(target&&target.id!==user().id){target.banned=!target.banned;save();render()}return}
 if(act==='delete-post'){const p=db.posts.find(x=>x.id===a.dataset.id);if(!p||(!user()||user().id!==p.userId&&user().role!=='admin')||!confirm('Delete this post?'))return;db.posts=db.posts.filter(x=>x.id!==a.dataset.id);save();render();return}
});
$('#app').addEventListener('submit',e=>{
 if(e.target.id==='replyForm'){e.preventDefault();const t=db.threads.find(x=>x.id===route()[1]);if(!t||t.locked)return;db.posts.push({id:id(),threadId:t.id,userId:user().id,body:e.target.body.value.trim(),created:now(),edited:false});t.updated=now();save();render();toast('Reply posted')}
});
$('#menuToggle').addEventListener('click',()=>$('#mobileNav').classList.toggle('open'));
window.addEventListener('hashchange',()=>{render();$('#mobileNav').classList.remove('open');window.scrollTo(0,0)});
window.addEventListener('storage',e=>{if(e.key===KEY){db=load();render()}});
render();
})();