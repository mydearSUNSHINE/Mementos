(function(){
  const audio=document.getElementById('page-track');
  const button=document.getElementById('music-toggle');
  const status=document.getElementById('music-status');
  if(!audio||!button||!status)return;
  const key=audio.getAttribute('data-mementos-track');
  const configured=window.MEMENTOS_AUDIO && window.MEMENTOS_AUDIO[key];
  if(configured){audio.src=configured;audio.load();}
  else{ audio.removeAttribute('src');button.disabled=true;status.textContent='Audio URL not configured yet';return;}
  function update(){
    button.textContent=audio.paused?'▶ PLAY MUSIC':'❚❚ PAUSE MUSIC';
    status.textContent=audio.paused?'Paused':'Playing';
  }
  button.addEventListener('click',function(){
    if(audio.paused){
      audio.play().then(update).catch(function(){status.textContent='Could not play this audio. Check the URL or try another browser.';});
    }else{audio.pause();update();}
  });
  audio.addEventListener('play',update);
  audio.addEventListener('pause',update);
  audio.addEventListener('error',function(){status.textContent='Audio unavailable. Verify its URL in audio-config.js';});
  // Browsers often block autoplay until a user gesture. The visible button is the fallback.
  audio.play().then(update).catch(function(){ status.textContent='Press play to hear the soundtrack'; });
})();
