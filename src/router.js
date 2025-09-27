import { createWebHistory, createRouter } from 'vue-router'
import { supabase } from '@/lib/supabaseClient'

import AcceuilView from '@/views/AcceuilView.vue'
import AboutView from '@/views/AboutView.vue'
import SessionsView from '@/views/SessionsView.vue'
import SessionView from './views/SessionView.vue'
import UeView from './views/UeView.vue'
import EpreuveView from './views/EpreuveView.vue'
import LocalView from './views/LocalView.vue'


const routes = [
  {path: '/', redirect: '/acceuil'},
  {path: '/acceuil',name: 'acceuil', component:AcceuilView, meta: {breadcrumb: 'Acceuil'}},
  {path: '/acceuil/sessions', name: 'sessions', component:SessionsView, meta: {requiresAuth: true, breadcrumb: 'Sessions', breadcrumbParent: 'acceuil'}},
  {path: '/acceuil/informations', component:AboutView, meta: {breadcrumb: 'à propos', breadcrumbParent: 'acceuil'}},
  {path: '/acceuil/sessions/session', component:SessionView,name:'session', meta:{requiresAuth: true, breadcrumb: 'session', breadcrumbParent: 'sessions',breadcrumbQuery: (route) => ({
    session: route.query.session
  })}},
  {path: '/acceuil/sessions/session/ue', component:UeView,name:'ue', meta:{requiresAuth: true, breadcrumb: 'ue', breadcrumbParent: 'session',breadcrumbQuery: (route) => ({
    session: route.query.session,
    ue: route.query.ue
  })}},
  {path: '/acceuil/sessions/session/ue/epreuve', component:EpreuveView ,name:'epreuve', meta:{requiresAuth: true, breadcrumb: 'epreuve', breadcrumbParent: 'ue',breadcrumbQuery: (route) => ({
    session: route.query.session,
    ue: route.query.ue,
    epreuve: route.query.epreuve
  })}},
  {path: '/acceuil/sessions/session/ue/epreuve/local', component:LocalView,name:'local', meta:{requiresAuth: true, breadcrumb: 'local', breadcrumbParent: 'epreuve'}, breadcrumbQuery: (route) => ({
    session: route.query.session,
    ue: route.query.ue,
    epreuve: route.query.epreuve,
    examination_roomid: route.query.examination_roomid
  })}
]


const router = createRouter({
  history: createWebHistory(),
  routes,
  })

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth){
    const { data } = await supabase.auth.getUser();
    if(!data.user){
        return {name: 'acceuil'};
    }
  }
  return true
})


export default router
