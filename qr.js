let input = document.getElementsByTagName("input")[0];
let btn = document.querySelector("button");
let img = document.getElementsByTagName("img")[0];

btn.addEventListener("click", () => {
  let data = input.value.trim();
  if (data == "") {
    alert("! Please Enter Value");
  } else {
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(data)}`;
    img.style.marginTop = '10px';
    img.style.marginRight = '5px';
    img.style.marginBottom = '5px';
    img.style.boxShadow = '5px 5px 10px black';
  }
});
