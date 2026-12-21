 const toggleBtn = document.getElementById('toggleBtn');
 const descriptionBtn = document.getElementById('descriptionBtn');
 const titlerBtn = document.getElementById('titlerBtn');
 const color3 = document.getElementById('color3');
 
 const color1 =document.querySelector('.color1');





 const color2 =document.querySelector('.color2');
 const color4 = document.querySelector('.color4');

let isDark=false;
 toggleBtn.addEventListener('click',() =>{
    isDark=!isDark;
    if(isDark) {

        titlerBtn.textContent="Dark Mode";
        descriptionBtn.textContent="The page is dark now.";
        toggleBtn.textContent="Light Mode "
        
        color1.classList.replace('bg-white','bg-[#0543AE]');
        color2.classList.replace('bg-[#F4FBFF]','bg-[#011755]');
        color3.classList.replace('bg-[#D9F1FD]','bg-[#011755]');
        titlerBtn.classList.replace('text-black','text-white');
        color4.classList.replace('text-black','text-white');
        descriptionBtn.classList.replace('text-[#3D5D7D]','text-[#C7E2F2]');
        toggleBtn.innerHTML=`<span><i class="fa-solid fa-sun p-2"></i>Light Mode</span>`
    }
    else{

        titlerBtn.textContent="Light Mode";
        descriptionBtn.textContent="The page is Light now.";
        toggleBtn.textContent="dark Mode "
        
        color1.classList.replace('bg-[#0543AE]','bg-white');
        color2.classList.replace('bg-[#011755]','bg-[#F4FBFF]');
        color3.classList.replace('bg-[#011755]','bg-[#D9F1FD]');
        titlerBtn.classList.replace('text-white','text-black');
        color4.classList.replace('text-white','text-black');
        descriptionBtn.classList.replace('text-[#C7E2F2]','text-[#3D5D7D],');
        toggleBtn.innerHTML=`<span><i class="fa-slab fa-regular fa-moon p-2"></i>Dark Mode</span>`






    }
        
     
 });