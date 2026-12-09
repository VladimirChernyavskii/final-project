<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '../stores/auth'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const form = reactive({ login: '', password: '' })

const requiredRules = [
  (val) => (val && val.trim().length > 0) || 'Обязательное поле'
]

async function onSubmit() {
  const ok = await auth.login(form.login.trim(), form.password)
  if (!ok) {
    $q.notify({ type: 'negative', message: auth.error })
    return
  }
  $q.notify({ type: 'positive', message: `Добро пожаловать, ${auth.userName}` })
  router.push(route.query.redirect || { name: 'signals' })
}
</script>

<template>
  <q-page padding class="row justify-center items-center">
    <div class="col-12 col-sm-8 col-md-5 col-lg-4">
      <q-card flat bordered>
        <q-card-section>
          <div class="text-h6">Вход в систему</div>
          <div class="text-caption text-grey">Учебная учётная запись из db.json</div>
        </q-card-section>
        <q-form @submit="onSubmit">
          <q-card-section class="q-gutter-md">
            <q-input v-model="form.login" label="Логин" outlined autofocus
              :rules="requiredRules" :disable="auth.checking" />
            <q-input v-model="form.password" label="Пароль" type="password" outlined
              :rules="requiredRules" :disable="auth.checking" />
          </q-card-section>
          <q-card-actions align="right">
            <q-btn color="primary" label="Войти" type="submit" icon="login"
              :loading="auth.checking" :disable="auth.checking" />
          </q-card-actions>
        </q-form>
      </q-card>
    </div>
  </q-page>
</template>
