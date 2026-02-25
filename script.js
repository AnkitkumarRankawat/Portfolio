// Loader Effect
window.onload = function(){
    setTimeout(()=>{
        document.getElementById("loader").style.display="none";
        document.getElementById("mainContent").classList.add("show");
    },2000);
}

// Enable Editing Alert
function enableEdit(){
    alert("Click on any text and edit your details!");
}