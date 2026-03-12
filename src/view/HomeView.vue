<template>
  <div class="homeDemo">
    <div class="div1">1</div>
    <div class="div2">2</div>
    <div class="div3">3</div>
    <div class="div4"></div>
    <div class="div5"></div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
console.log(route.query[0]);
console.log(localStorage.getItem("user"));
</script>

<style scoped>
.homeDemo {
  display: flex;
  justify-content: space-between;
  overflow: auto;
}
.div1,
.div2,
.div3,
.div4,
.div5 {
  /* width: calc((100% - 20px) / 3); */
  width: 300px;
  height: 30px;
  background-color: aqua;
  /* float: left; */
}
.div2 {
  background-color: red;
}
.div3 {
  background-color: black;
}
.div4 {
  background-color: blue;
}
.div5 {
  background-color: blueviolet;
  margin-right: 0;
}
</style>
