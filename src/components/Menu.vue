<template>
  <div class="menu">
    <h1>Қазақ әріптері ойыны</h1>
    <button @click="$emit('start')">Ойынды бастау</button>
  </div>
</template>

<script>
export default {
  name: "Menu"
}
</script>

<style src="../assets/menu.css"></style>