const countLike = document.getElementById("countLike");
const likebtn = document.getElementById("likebtn");
const text = document.getElementById("text");

let liked = false;

likebtn.addEventListener("click", () => {
  liked = !liked;
  if (liked) {
    likebtn.classList.replace("bg-white", "bg-[#FDE8E8]");
    likebtn.classList.replace("border-[#0578B7]","border-[#E5484D]");
    likebtn.classList.replace("text-[#0578B7]", "text-[#E5484D]");
    likebtn.innerHTML=`<span><i class="fa-solid fa-heart pr-2 "></i>Like</span>`;
     countLike.textContent=1;
     text.innerHTML=`<span>1 like</span>`;
  }
  else{
    likebtn.classList.replace("bg-[#FDE8E8]","bg-white");
    likebtn.classList.replace( "border-[#E5484D]","border-[#0578B7]");
    likebtn.classList.replace( "text-[#E5484D]","text-[#0578B7]");
    likebtn.innerHTML=`<span><i class="fa-sharp fa-regular fa-heart text-lg pr-2 "></i>Like</span>`;
     countLike.textContent=0;
     text.innerHTML=`<span>0 likes</span>`;


  }

});
