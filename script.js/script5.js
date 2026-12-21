const message = document.getElementById("message");
const sayBtn = document.getElementById("sayBtn");
const input = document.getElementById("input");

sayBtn.addEventListener("click", () => {
    
    message.textContent= "Hello;" ;
    message.textContent= "Hello; "+ input.value ;

    message.classList.replace('bg-white','bg-[#D9F1FD]');
    message.classList.replace('border-dashed','border');
    message.classList.replace('border-[#0578B7]','border-[#D9F1FD]');
    message.classList.replace('text-[#3D5D7D]','text-[#0578B7]');
    message.classList.add('font-bold')
    message.classList.add('text-2xl')


    
});
 