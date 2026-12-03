// Настройки игры. Для нового сезона (весна/лето/осень) меняются только эти значения и файлы в assets/.
window.GP_CONFIG = {
  supabaseUrl: 'https://crkjrfptioxybycnbvhx.supabase.co',
  supabaseKey: 'sb_publishable_fG5c3tgU7IuzH98YTp9r6g_FO17kM-j', // публичный ключ, его можно держать в коде

  season: {
    theme: 'summer',                         // оформление уровня: winter | spring | summer | autumn
    title: 'Летний ивент Gamer Paradise 2027',
    menuBackground: 'assets/menu_bg.png',     // картинка заставки (можно заменить на свою, GIF тоже можно)
    menuMusic: 'assets/menu_music.mp3',       // ЗАГЛУШКА: пока зимняя музыка, замени на свою
    gameMusic: 'assets/game_music.mp3',       // ЗАГЛУШКА: пока Jingle Bells, замени на свою
    fatalitySound: null,                     // сюда путь к записи Вити, например 'assets/fatality.mp3'
    caughtText: 'Витя вас догнал'
  },

  chaser: {
    name: 'Витя',
    head: 'assets/vitya_head.png'   // ЗАГЛУШКА: замени на голову Вити для этого сезона (PNG без фона, лицом вправо)
  }
};
