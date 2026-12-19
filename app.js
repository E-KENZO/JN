const I18N={
 km:{menuTitle:"ម៉ឺនុយ",menuGames:"ហ្គេមទាំងអស់",menuOrders:"ការបញ្ជាទិញ",menuSettings:"ការកំណត់",menuAdmin:"ចូល Admin",menuSupport:"ទាក់ទងជំនួយ",menuHome:"ទៅទំព័រដើម",username:"ឈ្មោះអ្នកប្រើប្រាស់",adminLogin:"ចូល Admin",eyebrow:"សូមស្វាគមន៍មកកាន់ JN STORE",heroTitle:"គណនីហ្គេមដែលអ្នកកំពុងស្វែងរក",heroText:"ជ្រើសរើសហ្គេម និងស្វែងរកគណនីដែលសាកសមនឹងអ្នក។",bannerCaption:"ទីផ្សារគណនីហ្គេម",chooseGame:"ជ្រើសរើសហ្គេម",gameTitle:"ជ្រើសរើសហ្គេម",gameNote:"ចុចលើហ្គេមដើម្បីមើលគណនី",allAccounts:"គណនីទាំងអស់",footerText:"© JN STORE រក្សាសិទ្ធិគ្រប់យ៉ាង។",email:"អ៊ីមែល",password:"ពាក្យសម្ងាត់",login:"ចូលប្រើ",loginNote:"Admin account ត្រូវបង្កើតក្នុង Supabase Authentication មុនពេលប្រើ។",dashboard:"ផ្ទាំងគ្រប់គ្រង Admin",tabProducts:"គណនី",tabGames:"ហ្គេម",tabImages:"រូបភាពទូទៅ",tabSettings:"ការកំណត់",manageAccounts:"គ្រប់គ្រងគណនី",manageAccountsSub:"បន្ថែម កែប្រែ ឬលុបគណនីដែលដាក់លក់។",addAccount:"+ បន្ថែមគណនី",newAccount:"បន្ថែមគណនីថ្មី",price:"តម្លៃ",titleKh:"ចំណងជើង (ខ្មែរ)",titleEn:"ចំណងជើង (អង់គ្លេស)",descKh:"ការពិពណ៌នា (ខ្មែរ)",descEn:"ការពិពណ៌នា (អង់គ្លេស)",imageUrl:"URL រូបភាព",uploadImage:"Upload រូបភាព",save:"រក្សាទុក",cancel:"បោះបង់",manageGames:"គ្រប់គ្រងហ្គេម",manageGamesSub:"ប្ដូររូបភាព និងបិទ/បើកហ្គេមតាមតម្រូវការ។",gameStatusText:"កំណត់ស្ថានភាព និងរូបភាពហ្គេម",selectGame:"ជ្រើសរើសហ្គេម",overlayText:"អក្សរនៅកណ្ដាលរូប (ខ្មែរ)",gameEnabled:"បើកហ្គេម (អាចចុចបាន)",saveStatus:"រក្សាទុកការកំណត់ហ្គេម",imageManager:"គ្រប់គ្រងរូបភាពទូទៅ",imageManagerSub:"កែរូបភាព Banner និង Logo។ រូបហ្គេមកែបាននៅផ្នែក ហ្គេម។",editImage:"កែរូបភាព",imageSlot:"ទីតាំងរូបភាព",saveImage:"រក្សាទុករូបភាព",settingsTitle:"ការកំណត់ Website",settingsNote:"ភាសាខ្មែរ និង English អាចប្ដូរបានពីប៊ូតុងនៅ Header។",backendStatus:"ស្ថានភាព Backend",adminAccount:"គណនី Admin",logout:"ចាកចេញពី Admin",buy:"ទិញគណនីនេះ",orderCreating:"កំពុងបង្កើត Order...",orderError:"មិនអាចបង្កើត Order បានទេ។ សូមសាកម្ដងទៀត។",orderTelegram:"Order ត្រូវបានបង្កើត! ចុចបន្តទៅ Telegram។",orderHelp:"លេខ Order នឹងត្រូវបានបង្កើតដោយស្វ័យប្រវត្តិ។"},
 en:{menuTitle:"MENU",menuGames:"All Games",menuOrders:"Orders",menuSettings:"Settings",menuAdmin:"Admin Login",menuSupport:"Contact Support",menuHome:"Back to Home",username:"Username",adminLogin:"Admin Login",eyebrow:"WELCOME TO JN STORE",heroTitle:"Find the game account you are looking for",heroText:"Choose a game and explore accounts that suit you.",bannerCaption:"GAME ACCOUNT MARKET",chooseGame:"CHOOSE YOUR GAME",gameTitle:"Choose a Game",gameNote:"Select a game to view accounts",allAccounts:"All Accounts",footerText:"© JN STORE. All rights reserved.",email:"Email",password:"Password",login:"Sign in",loginNote:"Create the admin account in Supabase Authentication before use.",dashboard:"Admin Dashboard",tabProducts:"Accounts",tabGames:"Games",tabImages:"Global Images",tabSettings:"Settings",manageAccounts:"Manage Accounts",manageAccountsSub:"Add, edit, or delete listed accounts.",addAccount:"+ Add Account",newAccount:"Add New Account",price:"Price",titleKh:"Title (Khmer)",titleEn:"Title (English)",descKh:"Description (Khmer)",descEn:"Description (English)",imageUrl:"Image URL",uploadImage:"Upload Image",save:"Save",cancel:"Cancel",manageGames:"Manage Games",manageGamesSub:"Change game images and toggle game availability.",gameStatusText:"Edit game status and image",selectGame:"Select game",overlayText:"Center overlay text (Khmer)",gameEnabled:"Enable game (clickable)",saveStatus:"Save Game Settings",imageManager:"Global Image Manager",imageManagerSub:"Edit banner and logo. Game images can be changed in the Games tab.",editImage:"Edit Image",imageSlot:"Image location",saveImage:"Save Image",settingsTitle:"Website Settings",settingsNote:"Switch Khmer and English using the header button.",backendStatus:"Backend status",adminAccount:"Admin account",logout:"Admin Logout",buy:"Buy this account",orderCreating:"Creating order...",orderError:"Could not create the order. Please try again.",orderTelegram:"Order created! Continue to Telegram.",orderHelp:"An order number will be generated automatically."}
};
const seedGames=[
{id:"roblox",name:"Roblox",image:"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=85",active:true,overlay:"មិនទាន់មានគណនី"},
{id:"freefire",name:"Free Fire",image:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85",active:false,overlay:"មិនទាន់មានគណនី"},
{id:"mobilelegends",name:"Mobile Legends",image:"https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85",active:true,overlay:"មិនទាន់មានគណនី"}
];
const demoState={games:seedGames,products:[],images:{banner:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=85",logo:""},lang:"km"};
let state=loadState(),supabaseClient=null,currentUser=null,selectedProductImage="",selectedManagedImage="",selectedGameImage="";
const cfg=window.JN_CONFIG||{};
if(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_URL.includes("YOUR_")&&window.supabase){supabaseClient=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY)}
function loadState(){try{return {...demoState,...JSON.parse(localStorage.getItem("jnStoreDemo")||"{}")}}catch{return structuredClone(demoState)}}
function persist(){localStorage.setItem("jnStoreDemo",JSON.stringify(state))}
function t(k){return (I18N[state.lang]||I18N.km)[k]||k}
function safe(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function titleOf(p){return state.lang==="km"?(p.title_kh||p.title_en):(p.title_en||p.title_kh)}
function descOf(p){return state.lang==="km"?(p.desc_kh||p.desc_en):(p.desc_en||p.desc_kh)}
function applyLang(){document.documentElement.lang=state.lang;document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});document.getElementById("langToggle").textContent=state.lang==="km"?"EN":"ខ្មែរ";renderPublic()}
function renderPublic(){
 document.getElementById("bannerImage").src=state.images.banner||demoState.images.banner;
 const logo=document.getElementById("brandLogo");if(logo&&state.images.logo){logo.src=state.images.logo;logo.classList.remove("hidden")}
 document.getElementById("gameGrid").innerHTML=state.games.map(g=>`<article class="game-card ${g.active?"active":"disabled"}" ${g.active?`data-game="${safe(g.id)}"`:"aria-disabled=true"}><div class="game-art"><img src="${safe(g.image)}" alt="${safe(g.name)}">${g.active?"":`<div class="game-overlay"><span>${safe(g.overlay||"មិនទាន់មានគណនី")}</span></div>`}</div><div class="game-name">${safe(g.name)}</div></article>`).join("");
 document.querySelectorAll(".game-card.active").forEach(el=>el.addEventListener("click",()=>showAccounts(el.dataset.game)));
 showAccounts(window.selectedGame||"all");
}
function showAccounts(gameId){
 window.selectedGame=gameId;const list=state.products.filter(p=>(gameId==="all"||p.game_id===gameId)&&p.active!==false);
 document.getElementById("accountHeading").textContent=gameId==="all"?t("allAccounts"):(state.games.find(g=>g.id===gameId)?.name||t("allAccounts"));document.getElementById("accountCount").textContent=list.length+" items";
 document.getElementById("accountGrid").innerHTML=list.length?list.map(p=>`<article class="account-card"><div class="account-image-wrap"><img src="${safe(p.image_url||"")}" alt="${safe(titleOf(p))}"><span class="account-ribbon">✨ JN VERIFIED</span></div><div class="account-info"><h3>${safe(titleOf(p))}</h3><p>${safe(descOf(p)||"")}</p><div class="account-bottom"><div class="price">${safe(p.price||"")}</div><button class="buy-btn" type="button" data-buy="${safe(p.id)}">🛒 ${safe(t("buy"))}</button></div></div></article>`).join(""):`<div class="empty-state">${state.lang==="km"?"មិនទាន់មានគណនីសម្រាប់លក់ទេ":"No accounts available yet."}</div>`;
 document.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>startOrder(b.dataset.buy,b)));
}
function modal(id,on){document.getElementById(id).classList.toggle("show",on)}
document.getElementById("langToggle").onclick=()=>{state.lang=state.lang==="km"?"en":"km";persist();applyLang()};
const siteMenu=document.getElementById("siteMenu"),menuBackdrop=document.getElementById("menuBackdrop"),menuToggle=document.getElementById("menuToggle"),settingsToggle=document.getElementById("settingsToggle"),settingsSubmenu=document.getElementById("settingsSubmenu");
function closeSiteMenu(){siteMenu.classList.remove("open");menuBackdrop.classList.remove("show");siteMenu.setAttribute("aria-hidden","true");menuToggle.setAttribute("aria-expanded","false");}
function openSiteMenu(){siteMenu.classList.add("open");menuBackdrop.classList.add("show");siteMenu.setAttribute("aria-hidden","false");menuToggle.setAttribute("aria-expanded","true");}
menuToggle.onclick=openSiteMenu;document.getElementById("menuClose").onclick=closeSiteMenu;menuBackdrop.onclick=closeSiteMenu;
settingsToggle.onclick=()=>{const opening=settingsSubmenu.hidden;settingsSubmenu.hidden=!opening;settingsToggle.setAttribute("aria-expanded",String(opening));settingsToggle.classList.toggle("expanded",opening)};
document.querySelectorAll("[data-menu-action]").forEach(item=>item.addEventListener("click",()=>{const action=item.dataset.menuAction;closeSiteMenu();if(action==="admin"){modal("loginModal",true);return}if(action==="games"){document.getElementById("gameSection").scrollIntoView({behavior:"smooth"});return}if(action==="orders"){showAccounts("all");document.getElementById("accountSection").scrollIntoView({behavior:"smooth"});return}if(action==="home"){window.scrollTo({top:0,behavior:"smooth"});}}));
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>modal(b.dataset.close,false));
document.getElementById("loginForm").onsubmit=async e=>{e.preventDefault();const msg=document.getElementById("loginMessage");if(!supabaseClient){msg.textContent="Supabase មិនទាន់បានកំណត់។ សូមពិនិត្យ config.js។";return}const enteredUsername=adminUsername.value.trim(),expectedUsername=cfg.ADMIN_USERNAME||"",adminEmailAddress=cfg.ADMIN_EMAIL||"";if(!expectedUsername||!adminEmailAddress||enteredUsername!==expectedUsername){msg.textContent="Username មិនត្រឹមត្រូវ ឬ Admin config មិនទាន់បានកំណត់។";return}const {data,error}=await supabaseClient.auth.signInWithPassword({email:adminEmailAddress,password:adminPassword.value});if(error){msg.textContent=error.message;return}currentUser=data.user;msg.textContent="";modal("loginModal",false);modal("adminModal",true);await loadRemote();renderAdmin();document.getElementById("adminStatus").textContent=currentUser.email};
document.getElementById("logoutBtn").onclick=async()=>{if(supabaseClient)await supabaseClient.auth.signOut();currentUser=null;modal("adminModal",false)};
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab,.tab-panel").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.getElementById("panel-"+b.dataset.tab).classList.add("active")});
function renderAdmin(){
 document.getElementById("backendStatus").textContent=supabaseClient?"Supabase connected":"Not configured";
 const opts=state.games.map(g=>`<option value="${safe(g.id)}">${safe(g.name)}</option>`).join("");productGame.innerHTML=opts;statusGame.innerHTML=opts;
 productAdminList.innerHTML=state.products.map(p=>`<div class="admin-item"><img src="${safe(p.image_url||"")}" alt=""><div class="item-main"><strong>${safe(p.title_en||p.title_kh)}</strong><small>${safe(p.price||"")} · ${safe(state.games.find(g=>g.id===p.game_id)?.name||"")}</small></div><div class="item-actions"><button data-edit="${safe(p.id)}">Edit</button><button class="delete" data-delete="${safe(p.id)}">Delete</button></div></div>`).join("")||'<div class="empty-state">No accounts yet</div>';
 productAdminList.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editProduct(b.dataset.edit));productAdminList.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>deleteProduct(b.dataset.delete));
 gameAdminList.innerHTML=state.games.map(g=>`<div class="admin-item"><img src="${safe(g.image)}"><div class="item-main"><strong>${safe(g.name)}</strong><small>${g.active?"បើក":"បានបិទ"} · ${safe(g.overlay)}</small></div><button data-status="${safe(g.id)}">កែរូប/ស្ថានភាព</button></div>`).join("");
 gameAdminList.querySelectorAll("[data-status]").forEach(b=>b.onclick=()=>{statusGame.value=b.dataset.status;const g=state.games.find(x=>x.id===b.dataset.status);statusText.value=g.overlay;statusActive.checked=g.active;selectedGameImage=g.image;preview("statusImagePreview",g.image)});
 imageManagerList.innerHTML=[{key:"banner",label:"Banner",url:state.images.banner},{key:"logo",label:"Logo",url:state.images.logo}].map(x=>`<div class="admin-item"><img src="${safe(x.url||"")}"><div class="item-main"><strong>${x.label}</strong><small>${x.key==="banner"?"Hero banner image":"Website logo"}</small></div><button data-image="${x.key}">Edit</button></div>`).join("");
 imageManagerList.querySelectorAll("[data-image]").forEach(b=>b.onclick=()=>{imageSlot.value=b.dataset.image;selectedManagedImage=state.images[b.dataset.image]||"";preview("managedPreview",selectedManagedImage)});
}
function preview(id,url){document.getElementById(id).innerHTML=url?`<img src="${safe(url)}" alt="preview">`:"Image preview"}

productImageFile.onchange=async()=>{const f=productImageFile.files[0];if(f){selectedProductImage=await uploadFile(f,"accounts");preview("productPreview",selectedProductImage||URL.createObjectURL(f))}};
managedImageFile.onchange=async()=>{const f=managedImageFile.files[0];if(f){selectedManagedImage=await uploadFile(f,"site");preview("managedPreview",selectedManagedImage||URL.createObjectURL(f))}};
statusImageFile.onchange=async()=>{const f=statusImageFile.files[0];if(f){selectedGameImage=await uploadFile(f,"games");preview("statusImagePreview",selectedGameImage||URL.createObjectURL(f))}};
async function uploadFile(file,folder){if(!supabaseClient)return URL.createObjectURL(file);const path=`${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`;const {error}=await supabaseClient.storage.from("jn-store-images").upload(path,file,{upsert:true});if(error){alert(error.message);return ""}return supabaseClient.storage.from("jn-store-images").getPublicUrl(path).data.publicUrl}
addProduct.onclick=()=>{productForm.classList.remove("hidden");productForm.reset();productId.value="";selectedProductImage="";preview("productPreview","")};cancelProduct.onclick=()=>productForm.classList.add("hidden");
function editProduct(id){const p=state.products.find(x=>String(x.id)===String(id));if(!p)return;productForm.classList.remove("hidden");productId.value=p.id;productGame.value=p.game_id;productPrice.value=p.price||"";productTitleKh.value=p.title_kh||"";productTitleEn.value=p.title_en||"";productDescKh.value=p.desc_kh||"";productDescEn.value=p.desc_en||"";selectedProductImage=p.image_url||"";preview("productPreview",p.image_url)}
productForm.onsubmit=async e=>{e.preventDefault();const p={id:productId.value||crypto.randomUUID(),game_id:productGame.value,price:productPrice.value,title_kh:productTitleKh.value,title_en:productTitleEn.value,desc_kh:productDescKh.value,desc_en:productDescEn.value,image_url:selectedProductImage,active:true};if(!p.image_url){alert("សូម Upload រូបភាពពីឧបករណ៍របស់អ្នក");return}if(productId.value)state.products=state.products.map(x=>String(x.id)===String(p.id)?p:x);else state.products.unshift(p);await saveRemote("accounts",p);persist();productForm.classList.add("hidden");renderAdmin();renderPublic()};
async function deleteProduct(id){if(!confirm("Delete this account?"))return;state.products=state.products.filter(p=>String(p.id)!==String(id));if(supabaseClient)await supabaseClient.from("accounts").delete().eq("id",id);persist();renderAdmin();renderPublic()}
gameForm.onsubmit=async e=>{e.preventDefault();const g=state.games.find(x=>x.id===statusGame.value);if(!g)return;g.active=statusActive.checked;g.overlay=statusText.value.trim()||"មិនទាន់មានគណនី";g.image=selectedGameImage||g.image;await saveRemote("games",g);persist();renderAdmin();renderPublic()};
imageForm.onsubmit=async e=>{e.preventDefault();const url=selectedManagedImage;if(!url){alert("សូមដាក់រូបភាព");return}state.images[imageSlot.value]=url;await saveRemote("site_images",{key:imageSlot.value,url});persist();renderAdmin();renderPublic()};
async function saveRemote(table,row){if(!supabaseClient)return;const {error}=await supabaseClient.from(table).upsert(row);if(error)alert(error.message)}
async function loadRemote(){if(!supabaseClient)return;for(const table of ["games","accounts"]){const {data,error}=await supabaseClient.from(table).select("*");if(!error&&data){if(table==="games"&&data.length)state.games=data;if(table==="accounts")state.products=data}}const {data:imgs}=await supabaseClient.from("site_images").select("*");if(imgs)imgs.forEach(x=>state.images[x.key]=x.url);persist();renderPublic()}
async function loadPublicCatalog(){if(!supabaseClient)return;const [games,accounts,imgs]=await Promise.all([supabaseClient.from("games").select("*"),supabaseClient.from("accounts").select("*"),supabaseClient.from("site_images").select("*")]);if(!games.error&&games.data?.length)state.games=games.data;if(!accounts.error&&accounts.data)state.products=accounts.data;if(!imgs.error&&imgs.data)imgs.data.forEach(x=>state.images[x.key]=x.url);persist();renderPublic()}
async function startOrder(productId,button){
 const product=state.products.find(p=>String(p.id)===String(productId));if(!product)return;
 if(!supabaseClient){alert(state.lang==="km"?"សូមភ្ជាប់ Supabase ដើម្បីបង្កើតលេខ Order។":"Connect Supabase to create an order number.");return}
 const old=button.innerHTML;button.disabled=true;button.innerHTML=`⏳ ${safe(t("orderCreating"))}`;
 try{
  const {data,error}=await supabaseClient.rpc("create_jn_order",{p_account_id:String(product.id)});
  if(error)throw error;
  const order=Array.isArray(data)?data[0]:data;if(!order?.order_code)throw new Error("Order number was not returned");
  const game=state.games.find(g=>g.id===product.game_id)?.name||"Game account";
  const message=`សួស្តី JN STORE! ខ្ញុំចង់ទិញគណនីនេះ។\nលេខ Order: ${order.order_code}\nហ្គេម: ${game}\nគណនី: ${titleOf(product)}\nតម្លៃ: ${product.price||"មិនបានកំណត់"}\nសូមជួយបញ្ជាក់ការទិញ។`;
  const telegramUrl=`https://t.me/${String(cfg.TELEGRAM_USERNAME||"rbeab_serj").replace(/^@/,"")}?text=${encodeURIComponent(message)}`;
  button.innerHTML="✈️ Telegram";button.disabled=false;button.onclick=()=>{window.location.href=telegramUrl};
  const notice=document.getElementById("orderNotice");notice.innerHTML=`<span>✅ ${safe(t("orderTelegram"))}</span><strong>${safe(order.order_code)}</strong><a href="${safe(telegramUrl)}" class="telegram-link">✈️ បន្តទៅ Telegram</a>`;notice.classList.add("show");
 }catch(err){console.error(err);alert((state.lang==="km"?"បង្កើត Order មិនបាន៖ ":"Order creation failed: ")+(err.message||t("orderError")));button.disabled=false;button.innerHTML=old}
}
// Lightweight falling sparkle/emoji layer (respects reduced-motion preference).
(function createSparkleRain(){
 const layer=document.querySelector(".sparkle-rain");
 if(!layer||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const symbols=["✦","✧","✨","⋆","💫"];
 for(let i=0;i<24;i++){
  const item=document.createElement("i");item.textContent=symbols[i%symbols.length];
  item.style.left=(Math.random()*100)+"%";item.style.animationDuration=(9+Math.random()*12)+"s";
  item.style.animationDelay=(-Math.random()*18)+"s";item.style.fontSize=(9+Math.random()*12)+"px";
  layer.appendChild(item);
 }
})();
applyLang();
loadPublicCatalog();
