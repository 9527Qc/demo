<template>
  <div class="login">
    this is login111
    <button @click="btn()">登录</button>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
// const data = [
//   {
//     aaa: "1",
//   },
// ];
// export default {
//   name: "LoginWorld",
// };
const btn = () => {
  // console.log(data[0].aaa);
  localStorage.setItem('user','111')
  router.push({
    path: "/",
    query: '1',
  });
};
</script>

<style lang="scss" scoped></style>
