
const voiceBtn = document.getElementById("voiceBtn");
const stopVoiceBtn = document.getElementById("stopVoiceBtn");
const themeToggle = document.getElementById("themeToggle");

voiceBtn.addEventListener("click", () => {

  speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(
    document.body.innerText
  );

  speech.lang = "en-US";
  speech.rate = 0.92;
  speech.pitch = 1.1;

  const voices = speechSynthesis.getVoices();

  const preferredVoice =
    voices.find(v => v.name.includes("Google US English")) ||
    voices.find(v => v.name.includes("Samantha")) ||
    voices.find(v => v.lang.includes("en"));

  if (preferredVoice) {
    speech.voice = preferredVoice;
  }

  speechSynthesis.speak(speech);

});

stopVoiceBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});
