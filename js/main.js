// ===== عدّل هنا =====
const YEARS = "";      // مثال "3" . لو فاضي أي رقم هيفتح
const START = 0;       // بداية الجزء من الأغنية بالثواني
const END = 0;         // نهاية الجزء بالثواني (0 = لآخر الأغنية)
// ====================
const $ = id => document.getElementById(id);
const song = $('song'), v = $('v'), play = $('play');
const toEn = s => s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();

function startSong(){ song.currentTime = START; song.play().catch(()=>{}); }

$('f').addEventListener('submit', e => {
  e.preventDefault();
  const n = toEn($('y').value);
  if (!/^\d+$/.test(n) || (YEARS && n !== YEARS)) {
    $('err').textContent = 'فكّري تاني واكتبي الرقم';
    return;
  }
  startSong();
  $('gate').hidden = true;
  $('surprise').hidden = false;
  scrollTo(0,0);
  v.play().catch(()=>{});
});

song.addEventListener('timeupdate', () => { if (END && song.currentTime >= END) song.currentTime = START; });
// song.addEventListener('ended', startSong);
song.addEventListener('play', () => play.textContent = 'وقّفي الأغنية');
song.addEventListener('pause', () => play.textContent = 'شغّلي الأغنية');
play.onclick = () => song.paused ? song.play() : song.pause();
// لو شغّلت صوت الفيديو، الأغنية تقف
v.addEventListener('volumechange', () => v.muted ? song.play() : song.pause());

document.querySelectorAll('figure img').forEach(i => i.onerror = () => i.parentElement.hidden = true);