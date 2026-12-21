const passwordBtn = document.getElementById("passwordBtn");
const showBtn = document.getElementById("showBtn");

let isHide=false;
showBtn.addEventListener("click", () => {
    isHide=!isHide;
    if(isHide){

        passwordBtn.type=Text;
        showBtn.innerHTML=`<span class="p-1 t"><i class="fa-regular fa-eye-slash px-1"></i>Hide</span>`;
    }
    else {
      passwordBtn.type= 'password';
        showBtn.innerHTML=`<span class="p-1" ><i class="fa-regular fa-eye px-1 "></i>Show</span>`;

    }

});
