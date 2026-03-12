// import { defineStore } from 'pinia'
// import type {LoginResponse, UserInfo} from '../../api/userTypes'

// import { useStorage } from '@vueuse/core'

// export const useUserStore = defineStore('user', () => {
//   const userInfoRef = useStorage('USER_INFO', {} as UserInfo, sessionStorage)
//   const tokenRef = useStorage('TOKEN', '', sessionStorage)

//   function setUserInfo(userInfo: UserInfo) {
//     userInfoRef.value = userInfo
//     console.log('userInfoRef====>',userInfoRef);
    
//   }
  
//   function setToken(token: string) {
//     tokenRef.value = token
//   }

//   function toLogin(param: LoginResponse) {    
//     setToken(param.token) 
//     setUserInfo(param.userInfo)
//   }
//   function toLogout() {
//     setUserInfo({} as UserInfo);
//     setToken("");
//     window.location.href = '/login'
// }
//   function getUsername() {
//     return userInfoRef.value.user
//   }

//   function getToken() {
//     return tokenRef.value
//   }

//   return { toLogin, toLogout, getToken, getUsername }
// })