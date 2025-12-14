<template>
  <div>
    <Menu v-if="scene === 'menu'" @start="startGame"/>
    <Game v-if="scene === 'game'" @end="endGame"/>
  </div>
</template>

<script>
import Menu from './components/Menu.vue';
import Game from './components/Game.vue';

export default {
  components: { Menu, Game },
  data() {
    return {
      scene: 'menu' // menu | game
    }
  },
  methods: {
    startGame() {
      this.scene = 'game';
    },
    endGame() {
      this.scene = 'menu';
    }
  }
}
</script>
