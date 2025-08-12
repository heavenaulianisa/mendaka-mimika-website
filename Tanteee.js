const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// Fungsi mengetik per huruf
async function animateText(text, delay = 100) {
  for (const char of text) {
    process.stdout.write(char);
    await sleep(delay);
  }
  process.stdout.write('\n');
}

// Fungsi menyanyi dengan delay
async function singLyric(lyric, delayBefore, typeSpeed) {
  await sleep(delayBefore);
  await animateText(lyric, typeSpeed);
}

// Main function
async function singSong() {
  const lyrics = [
    { text: "\nTante...", delayBefore: 300, speed: 80 },
    { text: "Sudah terbiasa terjadi tante", delayBefore: 2500, speed: 90 },
    { text: "Teman datang ketika lagi butuh saja", delayBefore: 5800, speed: 80 },
    { text: "Coba kalau lagi susah", delayBefore: 9500, speed: 150 },
    { text: "Mereka semua menghilaaaaaaaaaannnnnnggggggg\n", delayBefore: 13500, speed: 150 },
  ];

  for (const line of lyrics) {
    singLyric(line.text, line.delayBefore, line.speed);
  }
}

singSong();
