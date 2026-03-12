<template>
  <!-- <HelloWorld msg="Welcome to Your Vue.js App"/> -->
  <!-- <LoginWord></LoginWord> -->
  <!-- <RouterLink to="/">home</RouterLink>
  <RouterLink to="/about">about</RouterLink> -->
  <RouterView></RouterView>
</template>

<script>
// import HelloWorld from './components/HelloWorld.vue'
// import LoginWord from "./components/LoginWorld.vue";
import { RouterView } from "vue-router";
export default {
  name: "App",
  components: {
    // HelloWorld
    // LoginWord,
    RouterView
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
