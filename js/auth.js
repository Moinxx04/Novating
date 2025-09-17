
// js/auth.js - demo authentication using localStorage
const DemoUser = { email: "test@nova.com", password: "123456", name: "Nova Guest" };

export function login(email, password){
  // simple demo check
  if((email && password) && (email === DemoUser.email && password === DemoUser.password)){
    localStorage.setItem("nova_user", JSON.stringify({ email, name: DemoUser.name }));
    return { ok:true };
  }
  // allow any credentials as "demo" if not matching, for convenience:
  localStorage.setItem("nova_user", JSON.stringify({ email, name: email.split("@")[0] || "Guest" }));
  return { ok:true, demo:true };
}

export function logout(){
  localStorage.removeItem("nova_user");
}

export function getUser(){
  try{ return JSON.parse(localStorage.getItem("nova_user")); }catch(e){ return null; }
}

export function requireAuth(redirectTo="/login.html"){
  const u = getUser();
  if(!u){
    window.location.href = redirectTo;
  }
  return u;
}
