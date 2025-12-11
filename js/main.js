
var closeCard = document.getElementById("close").addEventListener("click", function () {
  document.querySelector("#layer").classList.add("d-none")




});


var close = document.getElementById("cancel").addEventListener("click", function () {
  document.querySelector("#layer").classList.add("d-none")




});

var addCard = document.querySelector(".add-button").addEventListener("click", function () {
  document.querySelector("#layer").classList.remove("d-none")
  isEditing = false
  console.log(isEditing)


});

  document.querySelector(".add-content ").addEventListener("click", function () {
      document.querySelector("#layer").classList.add("d-none")



    });
var fullName = document.getElementById("fullName");
var phone = document.getElementById("phone");
var email = document.getElementById("email");
var address = document.getElementById("address");
var note = document.getElementById("note");
var favourite = document.getElementById("favourite");
var Emergency = document.getElementById("Emergency");
var isEditing = false
var currentindex;
var cards = JSON.parse(localStorage.getItem("card")) || []
var atars
search()
 

function add() {



  if (isEditing == false) {
    var card = {
      fullName: fullName.value,
      phone: phone.value,
      email: email.value,
      address: address.value,
      note: note.value,
      favourite: favourite.checked,
      Emergency: Emergency.checked

    }


    var errors = validate(fullName, phone, email, address, note)


if(errors.fullName==undefined&&errors.phone==undefined&&errors.email==undefined&&errors.address==undefined&&errors.note==undefined){








    cards.push(card);
    localStorage.setItem("card", JSON.stringify(cards))

   
    Swal.fire({
      title: 'Added',
      text: 'Content Has been added successful',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000
    });
    resetValyes()
    search()
  }else{alert("validate data")}
}




 
 

  else {
    cards[currentindex] = {
      fullName: fullName.value,
      phone: phone.value,
      email: email.value,
      address: address.value,
      note: note.value,
      favourite: favourite.checked,
      Emergency: Emergency.checked,
    }

    Swal.fire({
      title: 'updated',
      text: 'Content Has been added Updated',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000
    });
    document.querySelector(".add-content ").addEventListener("click", function () {
      document.querySelector("#layer").classList.add("d-none")

    })
    search()

  }
  resetValyes()




}


function resetValyes() {
  fullName.value = "";
  phone.value = "";
  email.value = "";
  address.value = "";
  note.value = "";

};

function deleteCard(index) {

  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
  });
  swalWithBootstrapButtons.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    cancelButtonText: "No, cancel!",

    confirmButtonText: "Yes, delete it!",
    reverseButtons: true
  }).then((result) => {
    if (result.isConfirmed) {
      swalWithBootstrapButtons.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });

      cards.splice(index, 1)
      localStorage.setItem("card", JSON.stringify(cards));

      search()
    } else if (
      /* Read more about handling dismissals below */
      result.dismiss === Swal.DismissReason.cancel
    ) {
      swalWithBootstrapButtons.fire({
        title: "Cancelled",
        text: "Your imaginary file is safe :)",
        icon: "error"
      });
    }
  });




}


function updateCard(index) {

  isEditing = true
  document.querySelector("#layer").classList.remove("d-none")
  fullName.value = cards[index].fullName
  phone.value = cards[index].phone
  email.value = cards[index].email
  address.value = cards[index].address;
  note.value = cards[index].note

  currentindex = index


}

document.querySelector(".search").addEventListener("keyup", function () {
  search()
})

function search() {
 
  var term = document.querySelector(".search").value
  document.querySelector(".d").innerHTML = `
             
 

        <div class="d-flex div1  ">
            <span class="users"><i class="fa-solid fa-users me-3"></i></span>
            <div class="div-content ">
              <h4 class="total m-0">TOTAL</h4>
              <h5 id="number-total" class="resurlt">${cards.length}</h5>
            </div>

          </div>


              `

              if(cards.length==0){
                document.querySelector(".first-div").classList.remove("d-none")
               }
              else{
                                document.querySelector(".first-div").classList.remove("d-flex")

              }
  var innerCard = ""

  for (var i = 0; i < cards.length; i++) {
    if (cards[i].fullName.toLowerCase().includes(term.toLowerCase()) || cards[i].phone.includes(term) || cards[i].email.toLowerCase().includes(term.toLowerCase())) {
      var nameSpilt = cards[i].fullName.split("", 2).join("")

            



      innerCard += `  
        
         <div class="col-6 mb-3">
            <div class="  ineer-card p-4  ">
                   <div class="d-flex mb-3 ">
                    <span class=" userss me-2    position-relative">
                     ${nameSpilt}
                     
                         <span class="stars-div position-absolute"> <i class="fa-solid fa-star stars-icon  me-3"></i></span>
                          <span class="hearts-div position-absolute"> <i class="fa-solid fa-heart-pulse bg-danger stars-icon  me-3"></i></span>

                     </span>
                    <div class="ms-2">
                      <h3 class="name ">${cards[i].fullName}
                      
 
                      </h3>
                      <h4 class="phone-number d-flex align-content-center  "> <i
                          class="fa-solid fa-phone  phone-icon me-2"></i>${cards[i].phone}</h4>

                    </div>
                  </div>
                  <span class=" d-flex email">
                    <i class="fa-solid fa-envelope icon-message  me-2"></i>
                     ${cards[i].email}
                  </span>
                  <br>
                  <span class=" d-flex "><i class="fa-solid fa-location-dot me-2 location"></i>${cards[i].address}</span>
                  <br>
                  <div class="d-flex em">
                    <span class=" d-flex category-span me-2 "> shool</span>
                     ${cards[i].favourite ? `<span class="d-flex emergency-span me-3"><i class="fa-solid fa-star-pulse "></i>Favourite</span>` : ``}

 ${cards[i].Emergency ? `<span class="d-flex emergency-span"><i class="fa-solid fa-heart-pulse  ms-3"></i>Emergency</span>` : ``}
 
                  </div>

                  <hr>
                  <div class="icons d-flex justify-content-between">
                    <div class="d-flex align-items-center">
                      <i class="fa-solid fa-phone location me-3"></i>
                      <i class="fa-solid fa-envelope icon-message"></i>
                    </div>
                    <div >
                     <i    onClick="changeIconStars(${i})"  class="fa-regular fa-star star-icon  me-3"></i>

                       <i  onclick="changeIconHeart(${i})" class="fa-regular fa-heart heart heart-icon me-3"></i>
                      <i onclick="updateCard(${i})"    class="fa-solid fa-pen me-3 pen-icon"></i>
                      <button onclick="deleteCard(${i})" class="trash">  <i class="fa-solid fa-trash trash-icon"></i></button>

                     </div>
                     
                  </div>


                </div>
         
         </div>
        
        
         `


    } 

    
     


 
    document.querySelector(".cards").innerHTML = innerCard
 
  }
  
}




function changeIconStars(index) {

  var stars = document.querySelectorAll(".star-icon")

  var star = stars[index]
  var favouriteCount = 0;


  var y = star.classList.toggle("fa-solid")


  document.querySelector(".star-div").innerHTML = "";



  for (var i = 0; i < stars.length; i++) {



    var nameSpilt = cards[i].fullName.split("", 2).join("")


    if (stars[i].classList.contains("fa-solid")) {



      document.querySelector(".content-star").style.display = "none"
      document.querySelector(".star-div").innerHTML += `
                <div class="d-flex mb-3">
                    <span class="userss me-2">${nameSpilt}</span>
                    <div class="ms-2">
                        <h3 class="name">${cards[i].fullName}</h3>
                        <h4 class="phone-number d-flex align-content-center">
                            <i class="fa-solid fa-phone phone-icon me-2"></i>${cards[i].phone}</h4>
                    </div>
                </div>
            `;


             var numbers = Number(document.getElementById("number-favourite").innerHTML - 1)


      if (y == false) {
        document.querySelector(".c").innerHTML = `
             
 

           <div class="d-flex div1 ">
            <span class="users"><i class="fa-solid fa-star me-3"></i></span>
            <div class="div-content  ">
              <h4 class="total m-0">Favorites</h4>
              <h5 id="number-favourite" class="resurlt">${numbers}</h5>
            </div>

              `

      }

      document.querySelector(".c").innerHTML = `
             
 

           <div class="d-flex div1 ">
            <span class="users"><i class="fa-solid fa-star me-3"></i></span>
            <div class="div-content  ">
              <h4 class="total m-0">Favorites</h4>
              <h5 id="number-favourite" class="resurlt">${favouriteCount += 1}</h5>
            </div>

              `
      
    }

    var starDiv = document.querySelectorAll(".stars-div")


    starDiv[index].style.display = "block"

    if (y == false) {

      starDiv[index].style.display = "none"

    }
    if (document.querySelector(".star-div").innerHTML == ``) {
      document.querySelector(".content-star").style.display = "flex"
        document.querySelector(".c").innerHTML = `
             
 

           <div class="d-flex div1 ">
            <span class="users"><i class="fa-solid fa-star me-3"></i></span>
            <div class="div-content  ">
              <h4 class="total m-0">Favorites</h4>
              <h5 id="number-favourite" class="resurlt">0</h5>
            </div>

              `
       
    }
  

    






  }
   

}






function changeIconHeart(index) {

  var hearts = document.querySelectorAll(".heart");
  var heart = hearts[index];
  var x = heart.classList.toggle("fa-heart-pulse");
  console.log(heart)
  var heartCount = 0;
  heart.classList.toggle("fa-solid");


  document.querySelector(".heart-div").innerHTML = "";

  for (var i = 0; i < hearts.length; i++) {


    var nameSpilt = cards[i].fullName.split("", 2).join("")

    if (hearts[i].classList.contains("fa-heart-pulse")) {


      document.querySelector(".emergency-star").style.display = "none"
      document.querySelector(".heart-div").innerHTML += `
                <div class="d-flex mb-3">
                    <span class="userss me-2">${nameSpilt}</span>
                    <div class="ms-2">
                        <h3 class="name">${cards[i].fullName}</h3>
                        <h4 class="phone-number d-flex align-content-center">
                            <i class="fa-solid fa-phone phone-icon me-2"></i>${cards[i].phone}</h4>
                    </div>
                </div>
            `;
      var number = Number(document.getElementById("number-emergency").innerHTML - 1)


      if (x == false) {

        document.querySelector(".h").innerHTML = `
  <div class="d-flex  div1 ">
    <span class="users"><i class="fa-solid fa-heart-pulse me-3"></i></span>
    <div class="div-content">
      <h4 class="total m-0">Emergency</h4>
      <h5 id="number-emergency" class="resurlt">${number}</h5>
    </div>
  </div>`

      }


      document.querySelector(".h").innerHTML = `
             
 

           <div class="d-flex  div1 ">
            <span class="users"><i class="fa-solid fa-heart-pulse me-3"></i></span>
            <div class="div-content  ">
              <h4 class="total m-0">Emergency</h4>
              <h5 id="number-emergency" class="resurlt">${heartCount += 1}</h5>
            </div>

          </div>

              `

    }
    var heartDiv = document.querySelectorAll(".hearts-div")
    heartDiv[index].style.display = "block"


    if (x == false) {


      heartDiv[index].style.display = "none"




    }


    if (document.querySelector(".heart-div").innerHTML == "") {
      document.querySelector(".emergency-star").style.display = "flex"

      document.querySelector(".h").innerHTML = `
  <div class="d-flex  div1 ">
    <span class="users"><i class="fa-solid fa-heart-pulse me-3"></i></span>
    <div class="div-content">
      <h4 class="total m-0">Emergency</h4>
      <h5 id="number-emergency" class="resurlt">0</h5>
    </div>
  </div>`
    }





  }



}























function validate(fullName, phone, email, address, note) {

  var fullNameTest = /^[\w ]{3,20}$/;
  var phoneTest = /^(01)[0125][0-9]{8}$/;
  var emailTest = /^[a-zA-Z0-9]{1,8} ?[a-zA-Z0-99 ]{1,8}@[a-zA-Z0-9]{1,8}\.[a-zA-Z]{2,5}$/
  var addressTest = /^[\w-]{3,20}$/
  var noteTest = /^[\w-]{3,50}$/

  var errors = {}
  if (!fullNameTest.test(fullName.value)) {
    errors.fullName = "enter valid Name"
  }

  if (!phoneTest.test(phone.value)) {
    errors.phone = "enter valid Number phone"
  }




  if (!emailTest.test(email.value)) {
    errors.email = "enter valid email"
  }

  if (!addressTest.test(address.value)) {
    errors.address = "enter valid address"
  }


  if (!noteTest.test(note.value)) {
    errors.note = "enter valid note"
  }

  return errors
}



