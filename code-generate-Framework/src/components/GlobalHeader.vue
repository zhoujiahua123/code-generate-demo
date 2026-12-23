<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message, type MenuProps } from 'ant-design-vue'
import logoUrl from '@/assets/logo.png'
import { navigationItems, siteConfig } from '@/config'
import { LogoutOutlined } from '@ant-design/icons-vue'
import { useLoginUserStore } from '@/stores/loginUser.ts'
import { userLogout } from '@/api/userController.ts'

const loginUserStore = useLoginUserStore()

const route = useRoute()
const router = useRouter()

/** 由菜单配置生成的 Menu 数据源，按当前登录用户的角色过滤 */
const menuItems = computed<MenuProps['items']>(() =>
  navigationItems
    .filter(({ roles }) => !roles || roles.includes(loginUserStore.loginUser.userRole ?? ''))
    .map(({ key, label, icon }) => ({ key, label, icon })),
)

/** 当前路由对应的选中菜单项 */
const selectedKeys = computed(() => {
  const current = navigationItems.find((item) => item.path === route.path)
  return current ? [current.key] : []
})

const drawerOpen = ref(false)
const isMobile = ref(false)
let mediaQuery: MediaQueryList | null = null

const syncViewport = (event: MediaQueryListEvent | MediaQueryList) => {
  isMobile.value = event.matches
  if (!event.matches) {
    drawerOpen.value = false
  }
}

// 用户注销
const doLogout = async () => {
  const res = await userLogout()
  if (res.data.code === 0) {
    loginUserStore.setLoginUser({
      userName: '未登录',
    })
    message.success('退出登录成功')
    await router.push('/user/login')
  } else {
    message.error('退出登录失败，' + res.data.message)
  }
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 768px)')
  syncViewport(mediaQuery)
  mediaQuery.addEventListener('change', syncViewport)
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', syncViewport)
})

const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
  drawerOpen.value = false
  const path = String(key)
  if (path !== route.path) {
    void router.push(path)
  }
}
</script>

<template>
  <a-layout-header class="global-header">
    <div class="global-header__inner">
      <RouterLink class="global-header__brand" :to="siteConfig.homePath">
        <img class="global-header__logo" :src="logoUrl" :alt="siteConfig.title" />
        <span class="global-header__title">{{ siteConfig.title }}</span>
      </RouterLink>

      <a-menu
        v-if="!isMobile"
        class="global-header__menu"
        mode="horizontal"
        :items="menuItems"
        :selected-keys="selectedKeys"
        @click="handleMenuClick"
      />

      <div class="global-header__actions">
        <div v-if="loginUserStore.loginUser.id">
          <a-dropdown>
            <a-space>
              <a-avatar :src="loginUserStore.loginUser.userAvatar" />
              {{ loginUserStore.loginUser.userName ?? '无名' }}
            </a-space>
            <template #overlay>
              <a-menu>
                <a-menu-item @click="doLogout">
                  <LogoutOutlined />
                  退出登录
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
        <div v-else>
          <a-button type="primary" href="/user/login">登录</a-button>
        </div>
      </div>
    </div>
  </a-layout-header>

  <a-drawer
    v-model:open="drawerOpen"
    title="导航菜单"
    placement="left"
    :width="240"
    :body-style="{ padding: 0 }"
  >
    <a-menu
      mode="inline"
      :items="menuItems"
      :selected-keys="selectedKeys"
      @click="handleMenuClick"
    />
  </a-drawer>
</template>

<style scoped>
.global-header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: 64px;
  padding: 0 24px;
  line-height: normal;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.global-header__inner {
  display: flex;
  gap: 16px;
  align-items: center;
  max-width: 1280px;
  height: 100%;
  margin: 0 auto;
}

.global-header__brand {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
  align-items: center;
  color: rgba(0, 0, 0, 0.88);
  text-decoration: none;
}

.global-header__logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.global-header__title {
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}

.global-header__menu {
  flex: 1;
  min-width: 0;
  line-height: 64px;
  background: transparent;
  border-bottom: none;
}

.global-header__actions {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-left: auto;
}

.global-header__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .global-header {
    padding: 0 16px;
  }

  .global-header__title {
    font-size: 16px;
  }
}

@media (max-width: 420px) {
  .global-header__title {
    display: none;
  }
}
</style>
