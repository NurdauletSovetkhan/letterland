<template>
  <div class="game">
    <!-- Пузырьки -->
    <div v-for="(b, i) in bubbles" :key="i" class="bubble"
         :style="{ width: b.size+'px', height: b.size+'px', left: b.left+'%', animationDuration: b.duration+'s' }">
    </div>

    <h1>Қандай әріп екендігін тап</h1>

    <div v-if="!questionActive">
      <button @click="generateQuestion">Сұрақ шығару</button>
    </div>

    <div v-if="questionActive" class="question-area">
      <div :class="['letter', {show: showLetter}]">{{ currentLetter }}</div>
      <div class="options">
        <button v-for="option in options" :key="option" @click="check(option)">
          {{ option }}
        </button>
      </div>
      <div class="timer">Уақыт: {{ timer }} сек</div>
    </div>

    <div class="message" v-if="message">{{ message }}</div>
    <div class="score">Ұпай: <b>{{ score }}</b></div>

    <button class="back-btn" @click="$emit('end')">Менюге қайту</button>
  </div>
</template>

<script>
export default {
  name: "Game",
  data() {
    return {
      letters: [
        "А","Ә","Б","В","Г","Ғ","Д","Е","Ё","Ж","З","И","Й",
        "К","Қ","Л","М","Н","Ң","О","Ө","П","Р","С","Т","У",
        "Ұ","Ү","Ф","Х","Һ","Ц","Ч","Ш","Щ","Ъ","Ы","І","Ь",
        "Э","Ю","Я"
      ],
      score: parseInt(localStorage.getItem('kzScore') || 0),
      currentLetter: null,
      options: [],
      message: '',
      timer: 5,
      intervalId: null,
      questionActive: false,
      showLetter: false,
      bubbles: []
    };
  },
  mounted() {
    this.generateBubbles();
  },
  methods: {
    generateBubbles() {
      this.bubbles = Array.from({length: 8}).map(() => ({
        size: Math.floor(Math.random() * 60) + 40,
        left: Math.random() * 90,
        duration: Math.floor(Math.random() * 20) + 15
      }));
    },
    speak(text) {
      const ut = new SpeechSynthesisUtterance(text);
      ut.lang = 'kk-KZ';
      ut.rate = 0.9;
      speechSynthesis.speak(ut);
    },
    generateQuestion() {
      this.clearTimer();
      this.message = '';
      this.showLetter = false;

      const correct = this.letters[Math.floor(Math.random() * this.letters.length)];
      let wrong = [];
      while (wrong.length < 3) {
        const r = this.letters[Math.floor(Math.random() * this.letters.length)];
        if (r !== correct && !wrong.includes(r)) wrong.push(r);
      }
      this.options = [...wrong, correct].sort(() => Math.random() - 0.5);
      this.currentLetter = correct;
      this.questionActive = true;
      this.timer = 5;

      // Показ буквы с небольшой анимацией
      setTimeout(() => this.showLetter = true, 100);

      this.startTimer();
      this.speak(correct);
    },
    startTimer() {
      this.intervalId = setInterval(() => {
        this.timer--;
        if (this.timer <= 0) {
          this.check(null);
        }
      }, 1000);
    },
    clearTimer() {
      if (this.intervalId) clearInterval(this.intervalId);
    },
    check(option) {
      this.clearTimer();
      if (option === this.currentLetter) {
        this.message = "Дұрыс! Жарайсың!";
        this.score++;
        localStorage.setItem('kzScore', this.score);
      } else {
        this.message = `Қате! Дұрыс әріп: ${this.currentLetter}`;
      }
      this.questionActive = false;
    }
  },
  beforeUnmount() {
    this.clearTimer();
  }
};
</script>
<!-- Use correct attribute and path. Remove `scoped` so global rules (body/html) in the CSS apply. -->
<style src="../assets/game.css"></style>