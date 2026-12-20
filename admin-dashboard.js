(() => {
const KEY='jn_storefront_settings_v1';
const defaults={
 storeName:'JN STORE',searchText:'Search Account...',gamesTitle:'🎮 Popular Games',flashTitle:'🔥 Flash Sale',
 featuredTitle:'⭐ Featured Accounts',footerText:'Premium Game Account Marketplace',
 logo:'',banner:'',primaryColor:'#1683d8',backgroundColor:'#ffffff',telegram:'rbeab_serj',facebook:'',discord:'',
 games:[
 {name:'Roblox',image:'assets/games/roblox.jpg'},
 {name:'Free Fire',image:'assets/games/freefire.jpg'},
 {name:'Mobile Legends',image:'assets/games/mobilelegends.jpg'}
]};
let data={...defaults,...(JSON.parse(localStorage.getItem(KEY)||'{}'))};
data.games=(data.games&&data.games.length?data.games:defaults.games).map((g,i)=>({...defaults.games[i%3],...g}));
const $=id=>document.getElementById(id);
function setPreview(id,src){if(src)$(id).src=src;}
function readFile(file,cb){if(!file)return;const reader=new FileReader();reader.onload=()=>cb(reader.result);reader.readAsDataURL(file);}
function renderGames(){
 $('gameEditors').innerHTML=data.games.map((g,i)=>`<div class="adGame"><img id="gamePreview${i}" src="${g.image}" alt=""><label>Game ${i+1} name</label><input data-game-name="${i}" value="${escapeHtml(g.name)}"><label>Image URL</label><input data-game-url="${i}" value="${escapeHtml(g.image)}"><label>Upload image</label><input type="file" accept="image/*" data-game-file="${i}"></div>`).join('');
 $('gameEditors').querySelectorAll('[data-game-file]').forEach(el=>el.addEventListener('change',e=>readFile(e.target.files[0],src=>{const i=+el.dataset.gameFile;data.games[i].image=src;$('gamePreview'+i).src=src;})));
 $('gameEditors').querySelectorAll('[data-game-url]').forEach(el=>el.addEventListener('input',()=>{$('gamePreview'+el.dataset.gameUrl).src=el.value;}));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function load(){
 ['storeName','searchText','gamesTitle','flashTitle','featuredTitle','footerText','primaryColor','backgroundColor','telegram','facebook','discord'].forEach(k=>$(k).value=data[k]??'');
 $('logoUrl').value=data.logo.startsWith('data:')?'':data.logo;$('bannerUrl').value=data.banner.startsWith('data:')?'':data.banner;
 setPreview('logoPreview',data.logo);setPreview('bannerPreview',data.banner);renderGames();
}
$('logoFile').addEventListener('change',e=>readFile(e.target.files[0],src=>{data.logo=src;setPreview('logoPreview',src);}));
$('bannerFile').addEventListener('change',e=>readFile(e.target.files[0],src=>{data.banner=src;setPreview('bannerPreview',src);}));
$('logoUrl').addEventListener('input',e=>{data.logo=e.target.value;setPreview('logoPreview',data.logo);});
$('bannerUrl').addEventListener('input',e=>{data.banner=e.target.value;setPreview('bannerPreview',data.banner);});
$('saveAll').addEventListener('click',()=>{
 ['storeName','searchText','gamesTitle','flashTitle','featuredTitle','footerText','primaryColor','backgroundColor','telegram','facebook','discord'].forEach(k=>data[k]=$(k).value);
 data.games=data.games.map((g,i)=>({...g,name:$(`[data-game-name="${i}"]`)?.value||g.name,image:$(`[data-game-url="${i}"]`)?.value||g.image}));
 localStorage.setItem(KEY,JSON.stringify(data));$('saveStatus').textContent='Saved';toast('បានរក្សាទុកការកែប្រែ!');
});
function toast(msg){const el=document.createElement('div');el.className='adToast';el.textContent=msg;document.body.append(el);setTimeout(()=>el.remove(),2600);}
load();
})();