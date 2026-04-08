const menu=document.querySelector('.click')
const clickmenu=document.querySelector('.click-menu')
const text=document.querySelectorAll('.text')
const overlay=document.querySelector('.overlay')
text.forEach(el => {
    el.addEventListener('click', ()=> {
    
   menu.classList.toggle('active')
   overlay.classList.toggle('active')
})
overlay.addEventListener('click', ()=> {
    menu.classList.remove('active')
    overlay.classList.remove('active')
    search.classList.remove('active')
})
})
const user=document.querySelector('.user')
const three=document.querySelector('.three')
three.addEventListener('click', ()=> {
    user.classList.toggle('active')
})

const search=document.querySelector('.search')
const searchbar=document.querySelector('.one')
searchbar.addEventListener('click', ()=> {
    search.classList.toggle('active')
    overlay.classList.toggle('active')
})
//ここから下　サジェスト//
const input=document.querySelector('.search-box')
const suggest=document.querySelector('.suggest')

const box=[
 "カフェラテ",
  "抹茶ラテ",
  "フラペチーノ",
  "キャラメルマキアート",
  "エスプレッソ",
  "コールドブリュー"
];

input.addEventListener('input', ()=> {
    const value=input.value.toLowerCase();
    suggest.innerHTML="";

    if(value === "") {
        suggest.style.display="none"
        return;
    }

    const filtered=box.filter(item => 
        item.toLowerCase().includes(value)
    
        
    );

      suggest.style.display = "block";
    filtered.forEach(item => {
      const li=document.createElement("li");
      li.textContent=item;

      li.addEventListener("click", () => {
      input.value=item;
      suggest.style.display = "none";

      
       
     })
     suggest.appendChild(li);

    })
})
//scroll//
const scroll=document.querySelector('.scroll')
const leftbtn=document.querySelector('.leftbtn')
const rightbtn=document.querySelector('.rightbtn')

leftbtn.addEventListener('click', ()=> {
    scroll.scrollLeft += 200;
})
rightbtn.addEventListener('click', ()=> {
    scroll.scrollLeft -= 200;
})

