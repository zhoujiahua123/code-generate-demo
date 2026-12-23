import { h } from 'vue'
import type { VNode } from 'vue'
import { HomeOutlined } from '@ant-design/icons-vue'

export interface NavigationItem {
  /** 菜单唯一标识，同时作为跳转的路由地址 */
  key: string
  /** 菜单展示文案 */
  label: string
  /** 菜单点击后跳转的路由地址 */
  path: string
  /** 菜单图标，未配置则不显示图标 */
  icon?: () => VNode
  /** 可见角色，未配置表示所有角色都可见 */
  roles?: string[]
}

/** 站点基础信息 */
export const siteConfig = {
  title: '代码生成平台',
  homePath: '/',
}

/** 顶部导航菜单配置，新增菜单项在此追加即可 */
export const navigationItems: NavigationItem[] = [
  { key: '/', label: '首页', path: '/', icon: () => h(HomeOutlined) },
  { key: '/admin/userManage', label: '用户管理', path: '/admin/userManage', roles: ['admin'] },
  { key: '/about', label: '关于', path: '/about' },
]
