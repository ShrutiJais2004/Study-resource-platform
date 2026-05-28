const API = "http://localhost:3000";

// GO REGISTER
function goRegister(){
  window.location.href = "register.html";
}

// REGISTER
function register(){

  const user = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
    contact: document.getElementById("contact").value,
    dept: document.getElementById("dept").value
  };

  fetch(API + "/register",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(user)
  })
  .then(res=>res.json())
  .then(data=>{
    alert("✅ Registered Successfully");
    window.location.href="login.html";
  });

}

// LOGIN
function login(){

  const user = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };

  fetch(API + "/login",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(user)
  })
  .then(res=>res.json())
  .then(data=>{

    if(data.success){

      const role = document.getElementById("role").value;

      if(role === "admin"){
        window.location.href="admin.html";
      }else{
        window.location.href="dashboard.html";
      }

    }else{
      alert("❌ Invalid Login");
    }

  });

}

// ADD RESOURCE
function addResource(){

  const resource = {
    title: document.getElementById("title").value,
    subject: document.getElementById("subject").value,
    description: document.getElementById("desc").value,
    link: document.getElementById("link").value,
    date:new Date().toLocaleString()
  };

  fetch(API + "/resources",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(resource)
  })
  .then(res=>res.json())
  .then(data=>{
    alert("📚 Resource Added");
    loadResources();
  });

}

// LOAD RESOURCES
function loadResources(){

  fetch(API + "/resources")
  .then(res=>res.json())
  .then(data=>{

    const items = document.getElementById("items");

    items.innerHTML="";

    if(data.length===0){
      items.innerHTML="<p>No Resources Available</p>";
    }

    data.forEach((item,index)=>{

      items.innerHTML += `
      <div class="card">

        <h3>${item.title}</h3>

        <p><b>Subject:</b> ${item.subject}</p>

        <p>${item.description}</p>

        <p><small>${item.date}</small></p>

        <a href="${item.link}" target="_blank">📥 Open Resource</a>

        <button onclick="deleteResource(${index})">
        Delete
        </button>

      </div>
      `;

    });

  });

}

// DELETE
function deleteResource(index){

  fetch(API + "/resources/" + index,{
    method:"DELETE"
  })
  .then(res=>res.json())
  .then(data=>{
    loadResources();
  });

}

// SEARCH
function searchItem(){

  const value =
  document.getElementById("search")
  .value
  .toLowerCase();

  const cards =
  document.querySelectorAll(".card");

  cards.forEach(card=>{

    if(card.innerText.toLowerCase().includes(value)){
      card.style.display="block";
    }else{
      card.style.display="none";
    }

  });

}

// LOGOUT
function logout(){
  window.location.href="login.html";
}