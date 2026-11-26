const users = {
  "Thorne80": {rank:"Registered member",posts:42,avatar:"T",joined:"March 14, 2001",bio:"Usually around after midnight. Likes old radios, bad compression and long walks."},
  "E.Vance2003": {rank:"Moderator",posts:118,avatar:"E",joined:"January 06, 2001",bio:"Keeping the board tidy since the first rebuild. Please include dates when quoting old posts."},
  "S.Vale01": {rank:"Registered member",posts:17,avatar:"S",joined:"August 21, 2001",bio:"Collects postcards and little things people leave behind."},
  "K.Mercer03": {rank:"Registered member",posts:63,avatar:"K",joined:"February 02, 2002",bio:"Audio hobbyist. Mostly here to trade recordings and troubleshoot."},
  "Moth_17": {rank:"Guest",posts:6,avatar:"?",joined:"October 19, 2001",bio:"No profile information available."},
  "blue.static": {rank:"Registered member",posts:29,avatar:"∿",joined:"April 11, 2002",bio:"The ocean sounds different through every speaker."},
  "pixelpilot": {rank:"Registered member",posts:11,avatar:"P",joined:"June 03, 2002",bio:"Web graphics, old games and tiny animated buttons."}
};

const boards = [
  {id:"lobby",icon:"✧",name:"The Lobby",desc:"Introductions, general talk and things that don't fit anywhere else.",threads:18,posts:96,last:"May 28, 2003",author:"K.Mercer03"},
  {id:"sound",icon:"♫",name:"Sound & Signal",desc:"Recordings, equipment, strange noises and audio experiments.",threads:24,posts:143,last:"May 26, 2003",author:"Thorne80"},
  {id:"web",icon:"▧",name:"Web Workshop",desc:"Personal sites, HTML tricks, graphics and browser oddities.",threads:13,posts:72,last:"May 21, 2003",author:"E.Vance2003"},
  {id:"lost",icon:"☷",name:"Lost & Found",desc:"Old links, missing files and things nobody remembers posting.",threads:9,posts:51,last:"May 17, 2003",author:"Moth_17"},
  {id:"off",icon:"☁",name:"Off Topic",desc:"Anything else. Keep it friendly.",threads:31,posts:188,last:"May 12, 2003",author:"blue.static"}
];

const threads = [
  {id:"t001",board:"lobby",title:"welcome to the new board",author:"E.Vance2003",date:"January 06, 2001",replies:4,views:83,posts:[
    ["E.Vance2003","January 06, 2001","Finally got the board running again. The old one was eating posts, so this is a clean start. Say hello and please don't break anything for at least five minutes."],
    ["Thorne80","January 07, 2001","First. The blue header is a little too bright but I like it. Is the old guestbook gone for good?"],
    ["S.Vale01","September 02, 2001","hello! I found the link in a webring. This place feels familiar even though I've never been here."],
    ["E.Vance2003","September 03, 2001","Welcome, S. The guestbook is still backed up somewhere. I'll see if I can recover it."]
  ]},
  {id:"t002",board:"sound",title:"does anyone else hear a low tone on track 04?",author:"Thorne80",date:"March 18, 2001",replies:5,views:146,posts:[
    ["Thorne80","March 18, 2001","I copied a few tracks from a disc a friend gave me. Track 04 has a low tone underneath everything. It almost disappears if I turn the volume up. Anyone got a spectrum analyzer?"],
    ["E.Vance2003","March 19, 2001","Could be DC offset or a bad rip. Check it with headphones on another machine before assuming it's in the file."],
    ["S.Vale01","November 11, 2001","I heard it too. It sounds like a room with a fan running. I don't think it's unpleasant."],
    ["Thorne80","November 12, 2001","That's a good description. I still have the original disc, if anyone wants a copy."],
    ["Moth_17","November 13, 2001","dont cut the first two seconds out. it needs to stay there"],
    ["Thorne80","November 14, 2001","What first two seconds? The player shows silence."]
  ]},
  {id:"t003",board:"web",title:"tiny blue buttons / old site resources",author:"S.Vale01",date:"October 04, 2001",replies:3,views:67,posts:[
    ["S.Vale01","October 04, 2001","Does anyone have a collection of those little 88x31 buttons? I'm rebuilding my homepage and everything looks too empty."],
    ["pixelpilot","October 05, 2001","I have a zip. I'll put it on my Geocities page this weekend."],
    ["S.Vale01","December 12, 2001","Thank you! I saved the whole page. I might not be around much after this month, but I wanted to say the buttons are lovely."],
    ["E.Vance2003","December 13, 2001","Take care, Sarah. Your page is still in the links list."]
  ]},
  {id:"t004",board:"lost",title:"the mirror folder is not a mirror",author:"Moth_17",date:"December 19, 2001",replies:2,views:39,posts:[
    ["Moth_17","December 19, 2001","theres two folders with same name in the archive. one got the files backwards. dont overwrite neither one"],
    ["E.Vance2003","December 20, 2001","Which archive are you talking about? The public downloads folder only has one copy."],
    ["Moth_17","December 20, 2001","then your looking at the public one. leave the other alone"]
  ]},
  {id:"t005",board:"lobby",title:"new here — is this place still active?",author:"K.Mercer03",date:"February 02, 2002",replies:3,views:92,posts:[
    ["K.Mercer03","February 02, 2002","Hey. Found this board through a link on a very old personal page. Is anyone still checking in?"],
    ["Thorne80","February 03, 2002","Some of us. The sound forum gets a post every few weeks."],
    ["E.Vance2003","February 03, 2002","Welcome aboard. Some older threads are worth reading, but a few attachments are missing."],
    ["K.Mercer03","February 04, 2002","I'll have a look. I do a bit of recording, so maybe I can help with that."]
  ]},
  {id:"t006",board:"sound",title:"tape hiss, room tone, and other things",author:"K.Mercer03",date:"April 16, 2002",replies:4,views:121,posts:[
    ["K.Mercer03","April 16, 2002","I've been recording empty rooms for a project. Every room has a different noise floor. Does anyone keep samples?"],
    ["Thorne80","April 17, 2002","I have some from the old apartment. There's one with a clock ticking, but the clock isn't in the room when I listen back."],
    ["blue.static","April 18, 2002","Room tone is never really empty. That's why I like it."],
    ["Moth_17","April 19, 2002","keep the raw files. the ones that sound blank too. specially those"],
    ["K.Mercer03","April 20, 2002","I don't know what that means, but okay."]
  ]},
  {id:"t007",board:"lobby",title:"you still have the office?",author:"Thorne80",date:"August 09, 2002",replies:3,views:103,posts:[
    ["Thorne80","August 09, 2002","Vance, long time no see. You still using the same office? I was thinking of stopping by next week. We should catch up properly. How's the family?"],
    ["E.Vance2003","August 10, 2002","Still the same place. Friday is good. Bring that terrible coffee you used to drink. My lot are fine, thanks for asking. It'll be good to see you."],
    ["Thorne80","August 12, 2002","Friday then. Feels strange picking this up after all these years like we only missed a weekend."]
  ]},
  {id:"t008",board:"web",title:"anyone remember /quiet/ ?",author:"Thorne80",date:"September 02, 2002",replies:2,views:103,posts:[
    ["Thorne80","September 02, 2002","There used to be a page linked from here called /quiet/. I can't find it in the old links list. Was it taken down?"],
    ["E.Vance2003","September 03, 2002","I don't remember approving a page by that name. Maybe it was someone's personal directory."],
    ["Moth_17","September 04, 2002","it wasnt linked here. stop looking in the links list"]
  ]},
  {id:"t009",board:"off",title:"Friday catch-up",author:"E.Vance2003",date:"September 07, 2002",replies:2,views:76,posts:[
    ["E.Vance2003","September 07, 2002","Good to see you again, Thorne. I had forgotten how quickly you can turn a normal conversation into a three-hour argument about old equipment."],
    ["Thorne80","September 08, 2002","You missed it. We should do this more often. Also, I found that old box of tapes I told you about."],
    ["E.Vance2003","September 09, 2002","Keep them somewhere dry. We can go through them when you have time."]
  ]},
  {id:"t010",board:"lost",title:"backup index — please don't clean this up",author:"E.Vance2003",date:"January 23, 2003",replies:2,views:158,posts:[
    ["E.Vance2003","January 23, 2003","I found an old index file in a backup. The timestamps are inconsistent and some entries have no filenames. I'm leaving it untouched until I know what it is."],
    ["K.Mercer03","January 24, 2003","Could be an incomplete FTP listing. I can compare hashes if you send it over."],
    ["Moth_17","January 25, 2003","dont make a clean copy. the order is the only thing that matters"]
  ]},
  {id:"t011",board:"sound",title:"same tone, different recording",author:"K.Mercer03",date:"March 07, 2003",replies:3,views:177,posts:[
    ["K.Mercer03","March 07, 2003","I found the low tone Thorne mentioned in an unrelated recording. Different room, different recorder. It sits at almost the same frequency."],
    ["Thorne80","March 08, 2003","Can you upload a sample?"],
    ["K.Mercer03","March 09, 2003","Attached it. The first two seconds are just noise, as far as I can tell."],
    ["Moth_17","March 10, 2003","no. listen again with headphones. dont boost it"]
  ]},
  {id:"t012",board:"lobby",title:"working on this together",author:"Thorne80",date:"April 14, 2003",replies:3,views:112,posts:[
    ["Thorne80","April 14, 2003","Vance and I have been comparing the old recordings and the backup index. There are a few dates that don't line up. If anyone still has copies of files from 2001, please let us know."],
    ["E.Vance2003","April 15, 2003","Please send file names and original dates only for now. Don't rename or re-save anything before we compare it."],
    ["K.Mercer03","April 16, 2003","I can help with the audio side. Some of the files have the same low tone as the disc from the first thread."],
    ["Moth_17","April 17, 2003","you should stop putting the dates in one place. thats how it gets found"]
  ]},
  {id:"t013",board:"lobby",title:"board maintenance / may",author:"E.Vance2003",date:"May 02, 2003",replies:2,views:64,posts:[
    ["E.Vance2003","May 02, 2003","I'll be cleaning up broken image links this month. If you see something missing, let me know here rather than sending email."],
    ["K.Mercer03","May 03, 2003","The old mirror directory still responds, by the way. It returns a blank page, but the server log says 200."],
    ["E.Vance2003","May 04, 2003","That's not one of ours. Please don't keep requesting it."]
  ]},
  {id:"t014",board:"lost",title:"if the page is blank, wait a little",author:"Moth_17",date:"May 17, 2003",replies:1,views:28,posts:[
    ["Moth_17","May 17, 2003","some pages take longer to show when nobodys looking for them. dont refresh it too fast"],
    ["Thorne80","May 18, 2003","Is this a joke?"]
  ]},
  {id:"t015",board:"sound",title:"a copy that wasn't on the list",author:"K.Mercer03",date:"May 22, 2003",replies:2,views:93,posts:[
    ["K.Mercer03","May 22, 2003","I found another copy of the recording in a box I bought last week. Same tone, same first two seconds. The label on the case doesn't match the file dates."],
    ["Thorne80","May 23, 2003","Don't play it through the speakers again. Send me the original file and keep the case."],
    ["E.Vance2003","May 23, 2003","I agree. No edits, no conversions. We need to know exactly what was on it when you found it."]
  ]},
  {id:"t016",board:"lobby",title:"logging off for a while",author:"K.Mercer03",date:"May 28, 2003",replies:1,views:41,posts:[
    ["K.Mercer03","May 28, 2003","Bought a place to store some equipment. There was a small case with it, just a pen drive and a label I don't recognise. I plugged it in before I thought better of it. I'm going to be away for a bit. If I don't answer, don't come looking at the warehouse."],
    ["Thorne80","May 28, 2003","Kevin, what warehouse? You said you were only picking up the keys. Call me when you see this."]
  ]}
];

const content = document.getElementById("content");
const title = document.getElementById("window-title");
const address = document.getElementById("address-label");
const statusText = document.getElementById("status-text");
const backButton = document.getElementById("back-button");
let currentView = "boards";
let currentBoard = null;
let currentThread = null;
let currentMember = null;
let historyStack = [];
let localReplies = {};
try { localReplies = JSON.parse(localStorage.getItem("sn_replies") || "{}"); } catch { localReplies = {}; }
let toastTimer;

function toast(message){
  const el=document.getElementById("toast");
  el.textContent=message;el.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function setStatus(message){statusText.textContent=message;}
function navigate(view,data=null,push=true){
  if(push) historyStack.push({view:currentView,board:currentBoard,thread:currentThread,member:currentMember});
  currentView=view;
  if(view==="board") currentBoard=data;
  if(view==="thread") currentThread=data;
  if(view==="member") currentMember=data;
  render();
  content.scrollTop=0;
  backButton.disabled=historyStack.length===0;
}
function goBack(){
  const previous=historyStack.pop();
  if(!previous)return;
  currentView=previous.view;currentBoard=previous.board;currentThread=previous.thread;currentMember=previous.member;
  render();backButton.disabled=historyStack.length===0;
}
function header(kicker,heading,desc=""){
  return `<div class="page-kicker">${kicker}</div><h1>${heading}</h1>${desc?`<p class="lead">${desc}</p>`:""}`;
}
function boardById(id){return boards.find(b=>b.id===id);}
function userCard(name){
  const u=users[name]||{rank:"Unknown",posts:0,avatar:"?",joined:"Unknown",bio:""};
  return `<div class="member-card" data-member="${escapeAttr(name)}"><div class="avatar">${escapeHtml(u.avatar)}</div><div class="member-info"><b>${escapeHtml(name)}</b><span>${escapeHtml(u.rank)} · ${u.posts} posts</span></div></div>`;
}
function renderBoards(){
  const recent=[...threads].sort((a,b)=>Date.parse(b.posts[b.posts.length-1][1]+" 2003")-Date.parse(a.posts[a.posts.length-1][1]+" 2003")).slice(0,5);
  content.innerHTML=header("Welcome back","Shiro Noise","An independent message board for small conversations, strange sounds and things worth keeping.")+
  `<div class="welcome-panel"><div class="page-kicker">Community bulletin · May 2003</div><h2 style="margin:0;color:#246f99">A little place to leave a trace.</h2><p>The board is still here. Some old attachments may be missing, but the conversations remain. Please keep the archive readable for everyone.</p></div>
  <div class="panel-heading"><h2>Forum index</h2><span class="small-link">5 boards · 248 members</span></div>
  <table class="board-table"><thead><tr><th colspan="2">Board</th><th class="num">Topics</th><th class="num">Posts</th><th>Last post</th></tr></thead><tbody>
  ${boards.map(b=>`<tr><td class="board-icon">${b.icon}</td><td><div class="board-name" data-board="${b.id}">${b.name}</div><div class="board-desc">${b.desc}</div></td><td class="num">${b.threads}</td><td class="num">${b.posts}</td><td class="last-post">${b.last}<br><b>by ${b.author}</b></td></tr>`).join("")}
  </tbody></table>
  <div class="panel-heading"><h2>Recent discussions</h2><button class="small-link" data-view="search">Search all topics →</button></div>
  <div class="thread-list">${recent.map(threadRow).join("")}</div>
  <div class="footer-line"><span>Shiro Noise community board © 2001–2003</span><span>Best viewed at 1024 × 768</span></div>`;
}
function threadRow(t){
  const last=t.posts[t.posts.length-1];
  return `<div class="thread-row"><div class="thread-symbol">▤</div><div><div class="thread-title" data-thread="${t.id}">${escapeHtml(t.title)}</div><div class="thread-meta">Started by ${escapeHtml(t.author)} · ${escapeHtml(t.date)}</div></div><div class="thread-stat">${t.posts.length-1} replies<br>${t.views} views</div><div class="thread-last">Last post<br>${escapeHtml(last[1])}<br>by ${escapeHtml(last[0])}</div></div>`;
}
function renderBoard(){
  const b=boardById(currentBoard);
  if(!b){navigate("boards",null,false);return;}
  const list=threads.filter(t=>t.board===currentBoard).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  content.innerHTML=`<div class="crumbs"><button data-view="boards">Forum index</button> › ${b.name}</div>`+header("Board",b.name,b.desc)+
  `<div class="panel-heading"><h2>Topics in this board</h2><span class="small-link">${list.length} discussions</span></div><div class="thread-list">${list.map(threadRow).join("")}</div>
  <div class="notice">This is an archived community snapshot. New public topics are currently disabled.</div>`;
}
function renderThread(){
  const t=threads.find(x=>x.id===currentThread);
  if(!t){navigate("boards",null,false);return;}
  const b=boardById(t.board);
  const replies=localReplies[t.id]||[];
  const posts=[...t.posts,...replies];
  content.innerHTML=`<div class="crumbs"><button data-view="boards">Forum index</button> › <button data-board="${b.id}">${b.name}</button> › Topic</div>
  <div class="thread-header"><div class="page-kicker">${b.name} · archived discussion</div><h1>${escapeHtml(t.title)}</h1><div class="thread-meta">Started by ${escapeHtml(t.author)} · ${escapeHtml(t.date)} · ${posts.length} posts</div></div>
  ${posts.map((p,i)=>renderPost(p,i)).join("")}
  <div class="reply-box"><b style="color:#337b9f">Quick reply</b><div class="lead" style="margin:4px 0 0;font-size:11px">Your reply is saved only in this browser.</div><textarea id="reply-text" placeholder="Write a reply..."></textarea><div style="display:flex;justify-content:flex-end"><button class="xp-button" id="send-reply" data-id="${t.id}">Post reply</button></div></div>`;
}
function renderPost(p,i){
  const [name,date,body]=p;const u=users[name]||{rank:"Guest",posts:0,avatar:"?"};
  return `<article class="post"><div class="post-user"><div class="avatar">${escapeHtml(u.avatar)}</div><div><div class="username" data-member="${escapeAttr(name)}">${escapeHtml(name)}</div><div class="user-rank">${escapeHtml(u.rank)}</div><div class="user-posts">${u.posts} posts</div></div></div><div class="post-content"><div class="post-top"><span>#${String(i+1).padStart(3,"0")}</span><span>${escapeHtml(date)}</span></div><div class="post-body">${escapeHtml(body)}</div>${name==="Moth_17"?`<div class="signature">— sent from somewhere quiet</div>`:""}<div class="post-actions"><button class="xp-button" data-quote="${escapeAttr(name)}">Quote</button><button class="xp-button" data-copy="${escapeAttr(body)}">Copy text</button></div></div></article>`;
}
function renderMembers(){
  content.innerHTML=header("Community","Member list","People who have left a message on the Shiro Noise board.")+ 
  `<div class="search-row"><input class="search-input" id="member-search" placeholder="Find a member..."><button class="xp-button" id="member-search-button">Find</button></div><div class="member-grid" id="member-grid">${Object.keys(users).map(userCard).join("")}</div>
  <div class="footer-line"><span>Showing ${Object.keys(users).length} visible members</span><span>Registration is closed</span></div>`;
}
function renderMember(){
  const name=currentMember,u=users[name];
  if(!u){navigate("members",null,false);return;}
  const authored=threads.flatMap(t=>t.posts.filter(p=>p[0]===name).map(p=>({thread:t,post:p}))).sort((a,b)=>Date.parse(b.post[1])-Date.parse(a.post[1]));
  content.innerHTML=`<div class="crumbs"><button data-view="members">Member list</button> › Profile</div>`+header("Community profile",escapeHtml(name),"Public account information and archived activity.")+
  `<div class="profile-box"><div class="avatar">${escapeHtml(u.avatar)}</div><div><h2 style="margin:0 0 5px">${escapeHtml(name)}</h2><div class="profile-details">${escapeHtml(u.rank)}<br>Joined: ${escapeHtml(u.joined)}<br>Posts: ${u.posts}<br>${escapeHtml(u.bio)}</div></div></div>
  <h2>Recent activity</h2><div class="thread-list">${authored.length?authored.slice(0,8).map(x=>`<div class="thread-row"><div class="thread-symbol">▤</div><div><div class="thread-title" data-thread="${x.thread.id}">${escapeHtml(x.thread.title)}</div><div class="thread-meta">${escapeHtml(x.post[1])} · ${escapeHtml(x.post[2].slice(0,100))}</div></div></div>`).join(""):`<div class="empty-state">No public activity found.</div>`}</div>`;
}
function renderSearch(){
  content.innerHTML=header("Archive tools","Search archive","Search topic titles, post text, usernames and dates across the visible archive.")+ 
  `<div class="search-row"><input class="search-input" id="archive-search" placeholder="Try a word, username or date..."><button class="xp-button" id="archive-search-button">Search</button></div><div id="search-results"><div class="empty-state"><b>⌕ Find something</b>Enter a search term to look through the archive.</div></div>`;
}
function renderProfile(){
  const name="Thorne80",u=users[name];
  content.innerHTML=header("Personal area","My profile","A local preview of your community account.")+ 
  `<div class="profile-box"><div class="avatar">${u.avatar}</div><div><h2 style="margin:0 0 5px">${name}</h2><div class="profile-details">${u.rank}<br>Joined: ${u.joined}<br>Posts: ${u.posts}<br>${u.bio}</div></div></div>
  <div class="notice">You are viewing the public archive as a guest. Account editing and registration are unavailable in this snapshot.</div>`;
}
function renderInbox(){
  content.innerHTML=header("Personal area","Private messages","Your local message center.")+ 
  `<div class="empty-state"><b>✉ No messages</b>You don't have any private messages in this browser session.</div><div class="notice">The message system is part of the original board interface. Incoming messages are disabled in this archive.</div>`;
}
function renderAbout(){
  content.innerHTML=header("Information","About Shiro Noise","A community board first opened in 2001.")+ 
  `<div class="welcome-panel"><h2 style="margin:0">Shiro Noise</h2><p>Small conversations, old links, recordings, web experiments. The board was built for people who liked to leave a little piece of the day somewhere.</p></div>
  <h2>Archive notes</h2><table class="board-table"><tbody><tr><td><b>Board opened</b></td><td>January 2001</td></tr><tr><td><b>Current archive date</b></td><td>May 2003</td></tr><tr><td><b>Board software</b></td><td>SN Board 1.4</td></tr><tr><td><b>Last rebuild</b></td><td>September 2002</td></tr><tr><td><b>Maintainer</b></td><td>E.Vance2003</td></tr></tbody></table>
  <h2>A note from the admin</h2><p class="lead">Please don't repost private emails, don't delete old attachments, and don't assume a missing page was removed on purpose.</p>
  <div class="footer-line"><span>SN Board 1.4.2</span><span id="version-trigger" style="cursor:pointer">© 2001–2003</span></div>`;
}
function render(){
  const names={boards:"My Forums",board:boardById(currentBoard)?.name||"Forum",thread:"Discussion",members:"Member list",member:"Member profile",search:"Search archive",profile:"My profile",inbox:"Messages",about:"Read me"};
  title.textContent="Shiro Noise — "+(names[currentView]||"Community");
  address.textContent="http://shironoise.net/community/";
  setStatus(currentView==="thread"?"Viewing archived topic":"Done");
  if(currentView==="boards")renderBoards();
  if(currentView==="board")renderBoard();
  if(currentView==="thread")renderThread();
  if(currentView==="members")renderMembers();
  if(currentView==="member")renderMember();
  if(currentView==="search")renderSearch();
  if(currentView==="profile")renderProfile();
  if(currentView==="inbox")renderInbox();
  if(currentView==="about")renderAbout();
  document.querySelectorAll(".side-link").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView || (currentView==="board"&&b.dataset.view==="boards")));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s).replace(/`/g,"&#96;");}
function doSearch(){
  const q=document.getElementById("archive-search").value.trim().toLowerCase();
  const out=document.getElementById("search-results");
  if(!q){out.innerHTML='<div class="notice">Please enter a search term.</div>';return;}
  const matches=threads.filter(t=>t.title.toLowerCase().includes(q)||t.author.toLowerCase().includes(q)||t.date.toLowerCase().includes(q)||t.posts.some(p=>p.join(" ").toLowerCase().includes(q)));
  out.innerHTML=matches.length?`<div class="panel-heading"><h2>Results</h2><span class="small-link">${matches.length} topic(s) found</span></div><div class="thread-list">${matches.map(threadRow).join("")}</div>`:`<div class="empty-state"><b>No matches</b>No topics matched “${escapeHtml(q)}”.</div>`;
}
content.addEventListener("click",e=>{
  const board=e.target.closest("[data-board]");if(board){navigate("board",board.dataset.board);return;}
  const thread=e.target.closest("[data-thread]");if(thread){navigate("thread",thread.dataset.thread);return;}
  const member=e.target.closest("[data-member]");if(member){navigate("member",member.dataset.member);return;}
  const view=e.target.closest("[data-view]");if(view){navigate(view.dataset.view);return;}
  const quote=e.target.closest("[data-quote]");if(quote){const box=document.getElementById("reply-text");if(box){box.value=`[quote=${quote.dataset.quote}]\n\n[/quote]\n`;box.focus();}return;}
  const copy=e.target.closest("[data-copy]");if(copy){navigator.clipboard?.writeText(copy.dataset.copy).then(()=>toast("Post copied."),()=>toast("Clipboard unavailable."));return;}
  if(e.target.id==="send-reply"){
    const box=document.getElementById("reply-text"),value=box.value.trim();
    if(!value){toast("Write something first.");return;}
    const id=e.target.dataset.id;
    localReplies[id]=localReplies[id]||[];
    localReplies[id].push(["LocalGuest","May 2003",value]);
    users.LocalGuest={rank:"Guest",posts:1,avatar:"Y",joined:"May 2003",bio:"Local preview account."};
    localStorage.setItem("sn_replies",JSON.stringify(localReplies));
    renderThread();toast("Reply saved in this browser.");
  }
  if(e.target.id==="archive-search-button")doSearch();
  if(e.target.id==="member-search-button"){
    const q=document.getElementById("member-search").value.toLowerCase();
    document.querySelectorAll("#member-grid .member-card").forEach(card=>card.style.display=card.textContent.toLowerCase().includes(q)?"flex":"none");
  }
  if(e.target.id==="version-trigger")toast("SN Board 1.4.2 · archive build 05/2003");
});
content.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="archive-search")doSearch();if(e.key==="Enter"&&e.target.id==="member-search")document.getElementById("member-search-button").click();});
document.querySelectorAll("[data-view]").forEach(el=>el.addEventListener("click",()=>navigate(el.dataset.view)));
backButton.addEventListener("click",goBack);
document.getElementById("home-button").addEventListener("click",()=>navigate("boards"));
document.querySelector(".start-button").addEventListener("click",()=>toast("Shiro Noise is already open."));
document.querySelectorAll(".window-controls button").forEach((b,i)=>b.addEventListener("click",()=>toast(["Minimize is decorative in this archive.","Window is already maximized.","This window cannot be closed."][i])));
function updateClock(){const d=new Date();document.getElementById("clock").textContent=d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});}
updateClock();setInterval(updateClock,30000);render();
