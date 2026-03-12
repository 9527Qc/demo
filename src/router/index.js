import { createRouter, createWebHashHistory } from "vue-router";
import home from "../view/HomeView.vue"
import about from "../view/AboutView.vue"
import login from "../components/LoginWorld.vue"



const routes = [
    {
        path: "/",
        name: "home",
        component: home,
        meta: { requiresAuth: true }
    }, {
        path: "/about",
        name: "about",
        component: about
    }, {
        path: "/login",
        name: "login",
        component: login
    }
]


const router = createRouter({
    history: createWebHashHistory(process.env.BASE_URL),
    routes: routes
})


router.beforeEach((to, from, next) => {
    console.log(to, from, next)
    console.log(to.mata, "111")
    if (to.meta.requiresAuth) {
        const isAuser = localStorage.getItem('user') ? true : false
        if (!isAuser) {
            next({ name: 'login' })
        }else{
            next()
        }
    } else {
        next()
    }
})


export default router