function storeRec(){
    const carDetails = {
        brand:carBrand.value,
        price:carPrice.value,
        key:carKey.value,
    }
        if(carDetails.brand=="" ||carDetails.price=="" ||carDetails.key=="") {
      alert('Please fill all fields');
      return;
    }
else{
    if(carDetails.key in localStorage){
    alert("Already existed");

    }
    else{
        localStorage.setItem(carDetails.key,JSON.stringify(carDetails))
        alert("Added successfully!")
    }
}
}

function retrieveRec(){
    let enterKey = srchKy.value
    console.log(enterKey);
    if(enterKey in localStorage){
        let showDatas = JSON.parse(localStorage.getItem(enterKey))
        console.log(showDatas);
        result.innerHTML = `<div class="card" style="width: 18rem;">
  <div class="card-header">
    DETAILS
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">BRAND: ${showDatas.brand}</li>
    <li class="list-group-item">PRICE:${showDatas.price}</li>
    <li class="list-group-item">KEY:${showDatas.key}</li>
  </ul>
</div>`
    }
    else{
        alert("not found")
    }
}


function removeRec(){
let deleteKey = delKy.value
console.log(deleteKey);
if(deleteKey in localStorage){
    alert("deleted")
    JSON.parse(localStorage.removeItem(deleteKey))
}
else{
    alert("invalid key")
}
}
function clearAll(){
localStorage.clear()
alert("all cleared")
}