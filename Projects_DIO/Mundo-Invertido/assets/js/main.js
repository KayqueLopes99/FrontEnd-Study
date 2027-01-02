const audio = document.getElementById('music');
const button = document.getElementById('switch-theme-button');

audio.src = 'assets/musics/normal-world.mpeg'; 
audio.volume = 0.2;

window.addEventListener('click', () => {
  audio.play();
});

function switchTheme() {
  document.body.classList.toggle('dark-theme');
  document.body.classList.toggle('light-theme');

  const isDark = document.body.classList.contains('dark-theme');
  audio.src = `assets/musics/${isDark ? 'inverted-world' : 'normal-world'}.mpeg`;
  audio.play();
}

button.addEventListener('click', switchTheme);