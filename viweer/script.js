function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    
    document.getElementById('time').textContent = `${hours}:${minutes}`;
}

// Update time every second
setInterval(updateTime, 1000);
updateTime(); // Initial call to set time immediately
function handleHomeClick(){
   const mbsc=document.getElementById("mobileScreen");
   const homemsg=document.getElementById('homeMessage');

   mbsc.style.backgroundColor='#f39c12';

   homemsg.textContent="Home";
   homemsg.style.display='block';

}
function handlesearchClick(){
    const mbsc=document.getElementById("mobileScreen");
    const homemsg=document.getElementById('homeMessage');
 
    mbsc.style.backgroundColor='#e491a6';
 
    homemsg.textContent="Search";
    homemsg.style.display='block';
 
 }
 function handleprofileClick(){
    const mbsc=document.getElementById("mobileScreen");
    const homemsg=document.getElementById('homeMessage');
 
    mbsc.style.backgroundColor='#b3b389';
 
    homemsg.textContent="Profile";
    homemsg.style.display='block';
 
 }
 function handlesettingsClick(){
    const mbsc=document.getElementById("mobileScreen");
    const homemsg=document.getElementById('homeMessage');
 
    mbsc.style.backgroundColor='#558b71';
 
    homemsg.textContent="Settings";
    homemsg.style.display='block';
 
 }
 function handlefavotareClick(){
    const mbsc=document.getElementById("mobileScreen");
    const homemsg=document.getElementById('homeMessage');
 
    mbsc.style.backgroundColor='#994894';
 
    homemsg.textContent="Favourite";
    homemsg.style.display='block';
    homemsg.style.color='#252525';
 }
