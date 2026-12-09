const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: { name: 'signals' } },
      { path: 'signals', name: 'signals', component: () => import('@/pages/SignalsPage.vue') },
      { path: 'signals/:id', name: 'signal', component: () => import('@/pages/SignalPage.vue') },
      { path: 'stats', name: 'stats', component: () => import('@/pages/StatsPage.vue') }
    ],
  },
  {
    path: '/login',
    component: () => import('@/layouts/LoginLayout.vue'),
    children: [
      { path: '', name: 'login', component: () => import('@/pages/LoginPage.vue') }
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  }
]

export default routes
