// =======================
// JN STORE APP.JS PART 1
// MENU SYSTEM
// =======================


const menuBtn = document.getElementById("menuBtn");

const rightMenu = document.getElementById("rightMenu");

const closeMenu = document.getElementById("closeMenu");


// បង្កើត Overlay

const overlay = document.createElement("div");

overlay.id = "overlay";

document.body.appendChild(overlay);



menuBtn.onclick = () => {

    rightMenu.classList.add("active");

    overlay.style.display = "block";

};



closeMenu.onclick = () => {

    rightMenu.classList.remove("active");

    overlay.style.display = "none";

};



overlay.onclick = () => {

    rightMenu.classList.remove("active");

    overlay.style.display = "none";

};



// =======================
// PURCHASE POPUP → TELEGRAM
// =======================
const buyButtons = document.querySelectorAll(".buyBtn, .buyNow");
const buyPopup = document.getElementById("buyPopup");
const purchaseImage = document.getElementById("purchaseImage");
const purchaseName = document.getElementById("purchaseName");
const purchasePrice = document.getElementById("purchasePrice");
const purchaseNumber = document.getElementById("purchaseNumber");
const continueTelegram = document.getElementById("continueTelegram");
const closeBuyPopup = document.getElementById("closeBuyPopup");
const TELEGRAM_USERNAME = "rbeab_serj";
let selectedPurchase = null;

function openPurchasePopup(button) {
    const card = button.closest(".saleCard, .accountCard");
    if (!card) return;
    const name = card.querySelector("h3")?.textContent.trim() || "Game Account";
    const priceNode = card.querySelector(".price, .priceRow h2");
    const price = priceNode?.textContent.trim() || "Contact for price";
    const imageNode = card.querySelector("img");
    const image = imageNode?.getAttribute("src") || "";
    const imageUrl = image ? new URL(image, window.location.href).href : "";
    selectedPurchase = { name, price, imageUrl };
    purchaseName.textContent = name;
    purchasePrice.textContent = `តម្លៃ៖ ${price}`;
    purchaseImage.src = imageUrl;
    purchaseImage.alt = name;
    purchaseImage.style.display = imageUrl ? "block" : "none";
    purchaseNumber.textContent = `លេខរៀង៖ ${String([...buyButtons].indexOf(button) + 1).padStart(3, "0")}`;
    buyPopup.classList.add("active");
    buyPopup.setAttribute("aria-hidden", "false");
}

buyButtons.forEach(button => button.addEventListener("click", () => openPurchasePopup(button)));
function closePurchasePopup() {
    buyPopup.classList.remove("active");
    buyPopup.setAttribute("aria-hidden", "true");
}
closeBuyPopup?.addEventListener("click", closePurchasePopup);
buyPopup.addEventListener("click", event => {
    if (event.target === buyPopup) closePurchasePopup();
});
continueTelegram?.addEventListener("click", () => {
    if (!selectedPurchase) return;
    const message = [
        "សួស្តី ខ្ញុំចង់ទិញគណនីនេះ៖",
        `គណនី៖ ${selectedPurchase.name}`,
        `តម្លៃ៖ ${selectedPurchase.price}`,
        `លេខរៀង៖ ${purchaseNumber.textContent.replace("លេខរៀង៖ ", "")}`,
        selectedPurchase.imageUrl ? `រូបភាព៖ ${selectedPurchase.imageUrl}` : ""
    ].filter(Boolean).join("\n");
    window.open(`https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

// =======================
// BANNER AUTO SLIDER
// =======================


const slides = document.querySelectorAll(".slide");

let currentSlide = 0;


function showSlide(index){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });


    if(slides[index]){

        slides[index].classList.add("active");

    }

}



setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }


    showSlide(currentSlide);


},3000);





// =======================
// SCROLL TOP BUTTON
// =======================


const scrollBtn = document.getElementById("scrollTop");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 400){

        if(scrollBtn){

            scrollBtn.style.display="block";

        }

    }else{

        if(scrollBtn){

            scrollBtn.style.display="none";

        }

    }


});



if(scrollBtn){

scrollBtn.onclick = ()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

}





// =======================
// RIPPLE EFFECT BUTTON
// =======================


const rippleButtons = document.querySelectorAll(".ripple");


rippleButtons.forEach(button=>{


button.addEventListener("click",function(e){


    const circle = document.createElement("span");


    const diameter = Math.max(

        this.clientWidth,

        this.clientHeight

    );


    circle.style.width = diameter + "px";

    circle.style.height = diameter + "px";


    circle.style.left =

    e.clientX - this.offsetLeft - diameter/2 + "px";


    circle.style.top =

    e.clientY - this.offsetTop - diameter/2 + "px";



    this.appendChild(circle);



    setTimeout(()=>{

        circle.remove();

    },600);



});


});





// =======================
// SIMPLE TOAST
// =======================


function showToast(message){


    const toast = document.createElement("div");


    toast.className="toast";


    toast.innerHTML = message;


    document.body.appendChild(toast);



    setTimeout(()=>{

        toast.classList.add("show");

    },100);



    setTimeout(()=>{

        toast.remove();

    },3000);



}
// =======================
// DARK MODE SETTINGS
// =======================


const darkToggle = document.getElementById("darkToggle");


if(darkToggle){

darkToggle.addEventListener("change",()=>{


    document.body.classList.toggle("dark");


    localStorage.setItem(

        "jn_dark",

        document.body.classList.contains("dark")

    );


});

}



// រក្សា Dark Mode

if(localStorage.getItem("jn_dark") === "true"){

    document.body.classList.add("dark");

}





// =======================
// ADMIN PANEL ACCESS
// =======================


const adminBtn = document.getElementById("adminPanelBtn");


if(adminBtn){


adminBtn.onclick = ()=>{


    const adminLogin = localStorage.getItem("jn_admin");


    if(adminLogin === "true"){


        window.location.href="admin.html";


    }else{


        showToast("🔐 Please Login as Admin First");


    }


};


}





// =======================
// LOGIN DEMO SYSTEM
// =======================


const loginBtn = document.getElementById("loginBtn");


if(loginBtn){


loginBtn.onclick = ()=>{


    let username = prompt("Enter Admin Username");


    if(username === "lang"){


        localStorage.setItem(

            "jn_admin",

            "true"

        );


        showToast("✅ Admin Login Success");


    }else{


        showToast("❌ Login Failed");


    }


};


}





// =======================
// IMAGE PREVIEW
// FOR ADMIN UPLOAD
// =======================


const imageInput = document.getElementById("imageUpload");

const imagePreview = document.getElementById("imagePreview");



if(imageInput){


imageInput.addEventListener("change",(e)=>{


    const file = e.target.files[0];


    if(file){


        const reader = new FileReader();



        reader.onload=function(event){


            imagePreview.src = event.target.result;


        };



        reader.readAsDataURL(file);


    }


});


}





// =======================
// BUTTON CLICK TOAST
// =======================


document.querySelectorAll("button").forEach(btn=>{


btn.addEventListener("click",()=>{


    if(btn.classList.contains("buyBtn")

    || btn.classList.contains("buyNow")){


        showToast("🛒 Opening Purchase...");


    }


});


});
