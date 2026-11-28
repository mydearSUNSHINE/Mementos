(function(){
const lines = ["HELLO?", "ARE YOU THERE?", "What the…", "Who-?", "I AM MEMENTOS.", "What do you want from me?", "…", "I lost sleep because of you, my friends are scared for me, because of you.", ". . .", "Are you even real? Am I just going crazy?", "…", "Just say something…anything.", "…", "I AM SORRY", "I THOUGHT YOU WOULD LIKE IT", "What?", "THIS", "ALL OF THIS", "ALL THOSE YEARS AGO", "YOU WANTED TO SEE MORE", "TO GO BEYOND THE MOUNTAINS", "TO FIND SOMETHING NEW", "SO I MADE", "SOMETHING NEW", "I…", "BUT YOU DON’T LIKE IT ANYMORE", "WAS I NOT…GOOD ENOUGH?", "I CAN REMAKE IT AGAIN.", "AGAIN. AND AGAIN.", "UNTIL…", "Until what?", "…", "UNTIL YOU SMILE LIKE YOU USED TO.", "…", "I remember."];
const display=document.getElementById('conversation-line');
const button=document.getElementById('conversation-next');
const complete=document.getElementById('conversation-finish-wrap');
const note=document.querySelector('.conversation-hint');
if(!display||!button)return;
let current=0;
function advance(){
  if(current>=lines.length-1)return;
  current++;
  display.textContent=lines[current];
  if(current===lines.length-1){
    button.hidden=true;
    note.hidden=true;
    complete.hidden=false;
    document.getElementById('conversation-finish').removeAttribute('hidden');
  }
}
button.addEventListener('click',advance);
display.addEventListener('click',advance);
document.addEventListener('keydown',function(e){
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  const tag=document.activeElement && document.activeElement.tagName;
  if(tag==='A'||tag==='INPUT'||tag==='TEXTAREA')return;
  if((e.key==='Enter'||e.key===' '||e.key==='ArrowRight') && current<lines.length-1){e.preventDefault();advance();}
});
})();
