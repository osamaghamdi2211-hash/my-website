const users = [
  { username: "Meshal707", password: "123" },
  { username: "zaid555", password: "123" },
  { username: "Osama707", password: "123" }
];

function login(){
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const message  = document.getElementById("message");

  const validUser = users.find(
    u => u.username === username && u.password === password
  );

  if(validUser){
    localStorage.setItem("loggedIn","true");
    localStorage.setItem("username",username);
    window.location.href = "home.html";
  }else{
    message.innerText = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";
    message.style.color = "red";
  }
}

function logout(){
  localStorage.clear();
  window.location.href = "index.html";
}
