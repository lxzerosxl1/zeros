import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import type { ZAbilityRule } from '@zeros/ui'
import { ability } from '@/plugins/ability'

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/dashboards/crm' },
  { path: '/front-pages', redirect: '/front-pages/landing-page' },
  {
    path: '/pages/misc/coming-soon',
    component: () => import('@/pages/misc/ComingSoonPage.vue'),
    meta: { title: 'Muy pronto', layout: 'blank' },
  },
  {
    path: '/pages/misc/under-maintenance',
    component: () => import('@/pages/misc/UnderMaintenancePage.vue'),
    meta: { title: 'En mantenimiento', layout: 'blank' },
  },
  {
    path: '/pages/misc/not-found',
    component: () => import('@/pages/misc/NotFoundPage.vue'),
    meta: { title: 'Página no encontrada', layout: 'blank' },
  },
  {
    path: '/pages/misc/not-authorized',
    component: () => import('@/pages/misc/NotAuthorizedPage.vue'),
    meta: { title: 'Sin autorización', layout: 'blank' },
  },
  {
    path: '/pages/pricing',
    component: () => import('@/pages/pricing/PricingAdminPage.vue'),
    meta: { title: 'Precios' },
  },
  {
    path: '/pages/faq',
    component: () => import('@/pages/faq/FaqPage.vue'),
    meta: { title: 'Preguntas frecuentes' },
  },
  {
    path: '/front-pages/landing-page',
    component: () => import('@/pages/front-pages/LandingPage.vue'),
    meta: { title: 'Zeros', layout: 'front' },
  },
  {
    path: '/front-pages/pricing',
    component: () => import('@/pages/front-pages/PricingPage.vue'),
    meta: { title: 'Precios', layout: 'front' },
  },
  {
    path: '/front-pages/payment',
    component: () => import('@/pages/front-pages/PaymentPage.vue'),
    meta: { title: 'Pago', layout: 'front' },
  },
  {
    path: '/front-pages/checkout',
    component: () => import('@/pages/front-pages/FrontCheckoutPage.vue'),
    meta: { title: 'Checkout', layout: 'front' },
  },
  {
    path: '/front-pages/help-center',
    component: () => import('@/pages/front-pages/HelpCenterPage.vue'),
    meta: { title: 'Centro de ayuda', layout: 'front' },
  },
  {
    path: '/front-pages/help-center/article/:slug',
    component: () => import('@/pages/front-pages/HelpCenterArticlePage.vue'),
    meta: { title: 'Artículo de ayuda', layout: 'front' },
  },
  {
    path: '/apps/user/list',
    component: () => import('@/pages/apps/user/list/UserListPage.vue'),
    meta: { title: 'Usuarios' },
  },
  {
    path: '/apps/user/view/:id',
    component: () => import('@/pages/apps/user/view/UserViewPage.vue'),
    meta: { title: 'Detalle de usuario' },
  },
  {
    path: '/pages/authentication/login-v1',
    component: () => import('@/pages/authentication/LoginV1Page.vue'),
    meta: { title: 'Iniciar sesión', layout: 'blank' },
  },
  {
    path: '/pages/authentication/login-v2',
    component: () => import('@/pages/authentication/LoginV2Page.vue'),
    meta: { title: 'Iniciar sesión', layout: 'blank' },
  },
  {
    path: '/pages/authentication/register-v1',
    component: () => import('@/pages/authentication/RegisterV1Page.vue'),
    meta: { title: 'Crear cuenta', layout: 'blank' },
  },
  {
    path: '/pages/authentication/register-v2',
    component: () => import('@/pages/authentication/RegisterV2Page.vue'),
    meta: { title: 'Crear cuenta', layout: 'blank' },
  },
  {
    path: '/pages/authentication/register-multi-steps',
    component: () => import('@/pages/authentication/RegisterMultiStepsPage.vue'),
    meta: { title: 'Crear cuenta', layout: 'blank' },
  },
  {
    path: '/pages/authentication/forgot-password-v1',
    component: () => import('@/pages/authentication/ForgotPasswordV1Page.vue'),
    meta: { title: 'Recuperar contraseña', layout: 'blank' },
  },
  {
    path: '/pages/authentication/forgot-password-v2',
    component: () => import('@/pages/authentication/ForgotPasswordV2Page.vue'),
    meta: { title: 'Recuperar contraseña', layout: 'blank' },
  },
  {
    path: '/pages/authentication/reset-password-v1',
    component: () => import('@/pages/authentication/ResetPasswordV1Page.vue'),
    meta: { title: 'Restablecer contraseña', layout: 'blank' },
  },
  {
    path: '/pages/authentication/reset-password-v2',
    component: () => import('@/pages/authentication/ResetPasswordV2Page.vue'),
    meta: { title: 'Restablecer contraseña', layout: 'blank' },
  },
  {
    path: '/pages/authentication/two-steps-v1',
    component: () => import('@/pages/authentication/TwoStepsV1Page.vue'),
    meta: { title: 'Verificación en dos pasos', layout: 'blank' },
  },
  {
    path: '/pages/authentication/two-steps-v2',
    component: () => import('@/pages/authentication/TwoStepsV2Page.vue'),
    meta: { title: 'Verificación en dos pasos', layout: 'blank' },
  },
  {
    path: '/wizard-examples/checkout',
    component: () => import('@/pages/wizard-examples/checkout/CheckoutPage.vue'),
    meta: { title: 'Checkout' },
  },
  {
    path: '/pages/dialog-examples',
    component: () => import('@/pages/dialog-examples/DialogExamplesPage.vue'),
    meta: { title: 'Ejemplos de diálogos' },
  },
  {
    path: '/access-control',
    component: () => import('@/pages/access-control/AccessControlPage.vue'),
    meta: { title: 'Control de acceso' },
  },
  { path: '/nav-levels', redirect: '/nav-levels/2.1' },
  {
    path: '/nav-levels/:level(2\\.1|3\\.1|3\\.2)',
    component: () => import('@/pages/nav-levels/NavLevelsPage.vue'),
    meta: { title: 'Niveles del menú' },
  },
  {
    path: '/docs',
    component: () => import('@/pages/docs/DocsPage.vue'),
    meta: { title: 'Documentación' },
  },
  {
    path: '/charts/apex-chart',
    component: () => import('@/pages/charts/ApexChartPage.vue'),
    meta: { title: 'Gráficos' },
  },
  {
    path: '/charts/chartjs',
    component: () => import('@/pages/charts/ChartjsPage.vue'),
    meta: { title: 'Gráficos (2)' },
  },
  {
    path: '/pages/typography',
    component: () => import('@/pages/ui-elements/TypographyPage.vue'),
    meta: { title: 'Tipografía' },
  },
  {
    path: '/pages/icons',
    component: () => import('@/pages/ui-elements/IconsPage.vue'),
    meta: { title: 'Íconos' },
  },
  {
    path: '/wizard-examples/property-listing',
    component: () => import('@/pages/wizard-examples/PropertyListingPage.vue'),
    meta: { title: 'Publicar inmueble' },
  },
  {
    path: '/wizard-examples/create-deal',
    component: () => import('@/pages/wizard-examples/CreateDealPage.vue'),
    meta: { title: 'Crear oferta' },
  },
  {
    path: '/tables/simple-table',
    component: () => import('@/pages/tables/simple/SimpleTablePage.vue'),
    meta: { title: 'Simple Table' },
  },
  {
    path: '/tables/data-table',
    component: () => import('@/pages/tables/data/DataTablePage.vue'),
    meta: { title: 'Data Table' },
  },
  { path: '/pages/account-settings', redirect: '/pages/account-settings/account' },
  {
    path: '/pages/account-settings/:tab(account|security|billing-plans|notification|connection)',
    component: () => import('@/pages/account-settings/AccountSettingsPage.vue'),
    meta: { title: 'Configuración de cuenta' },
  },
  { path: '/pages/user-profile', redirect: '/pages/user-profile/profile' },
  {
    path: '/pages/user-profile/:tab(profile|teams|projects|connections)',
    component: () => import('@/pages/user-profile/UserProfilePage.vue'),
    meta: { title: 'Perfil de usuario' },
  },
  { path: '/apps/ecommerce', redirect: '/apps/ecommerce/dashboard' },
  { path: '/apps/ecommerce/customer', redirect: '/apps/ecommerce/customer/list' },
  {
    path: '/apps/ecommerce/customer/list',
    component: () => import('@/pages/apps/ecommerce/customer/CustomerListPage.vue'),
    meta: { title: 'Clientes' },
  },
  {
    path: '/apps/ecommerce/customer/details/:id',
    component: () => import('@/pages/apps/ecommerce/customer/CustomerDetailsPage.vue'),
    meta: { title: 'Detalle del cliente' },
  },
  { path: '/apps/ecommerce/order', redirect: '/apps/ecommerce/order/list' },
  {
    path: '/apps/ecommerce/order/list',
    component: () => import('@/pages/apps/ecommerce/order/OrderListPage.vue'),
    meta: { title: 'Pedidos' },
  },
  {
    path: '/apps/ecommerce/order/details/:id',
    component: () => import('@/pages/apps/ecommerce/order/OrderDetailsPage.vue'),
    meta: { title: 'Detalle del pedido' },
  },
  { path: '/apps/ecommerce/product', redirect: '/apps/ecommerce/product/list' },
  {
    path: '/apps/ecommerce/product/list',
    component: () => import('@/pages/apps/ecommerce/product/ProductListPage.vue'),
    meta: { title: 'Productos' },
  },
  {
    path: '/apps/ecommerce/product/add',
    component: () => import('@/pages/apps/ecommerce/product/ProductAddPage.vue'),
    meta: { title: 'Agregar producto' },
  },
  {
    path: '/apps/ecommerce/product/category-list',
    component: () => import('@/pages/apps/ecommerce/product/CategoryListPage.vue'),
    meta: { title: 'Categorías' },
  },
  {
    path: '/apps/ecommerce/dashboard',
    component: () => import('@/pages/apps/ecommerce/EcommerceDashboardPage.vue'),
    meta: { title: 'eCommerce' },
  },
  {
    path: '/apps/ecommerce/manage-review',
    component: () => import('@/pages/apps/ecommerce/EcommerceManageReviewPage.vue'),
    meta: { title: 'Reseñas' },
  },
  {
    path: '/apps/ecommerce/referrals',
    component: () => import('@/pages/apps/ecommerce/EcommerceReferralsPage.vue'),
    meta: { title: 'Referidos' },
  },
  {
    path: '/apps/ecommerce/settings',
    component: () => import('@/pages/apps/ecommerce/EcommerceSettingsPage.vue'),
    meta: { title: 'Configuración de la tienda' },
  },
  { path: '/apps/academy', redirect: '/apps/academy/dashboard' },
  {
    path: '/apps/academy/dashboard',
    component: () => import('@/pages/apps/academy/AcademyDashboardPage.vue'),
    meta: { title: 'Academia' },
  },
  {
    path: '/apps/academy/my-course',
    component: () => import('@/pages/apps/academy/AcademyMyCoursePage.vue'),
    meta: { title: 'Mis cursos' },
  },
  {
    path: '/apps/academy/course-details',
    component: () => import('@/pages/apps/academy/AcademyCourseDetailsPage.vue'),
    meta: { title: 'Detalle del curso' },
  },
  { path: '/apps/logistics', redirect: '/apps/logistics/dashboard' },
  {
    path: '/apps/logistics/dashboard',
    component: () => import('@/pages/apps/logistics/LogisticsDashboardPage.vue'),
    meta: { title: 'Logística' },
  },
  {
    path: '/apps/logistics/fleet',
    component: () => import('@/pages/apps/logistics/LogisticsFleetPage.vue'),
    meta: { title: 'Flota' },
  },
  { path: '/apps/email', redirect: '/apps/email/inbox' },
  {
    path: '/apps/email/label/:label',
    component: () => import('@/pages/apps/email/EmailPage.vue'),
    meta: { title: 'Correo' },
  },
  {
    path: '/apps/email/:folder',
    component: () => import('@/pages/apps/email/EmailPage.vue'),
    meta: { title: 'Correo' },
  },
  {
    path: '/apps/chat',
    component: () => import('@/pages/apps/chat/ChatPage.vue'),
    meta: { title: 'Chat' },
  },
  {
    path: '/apps/calendar',
    component: () => import('@/pages/apps/calendar/CalendarPage.vue'),
    meta: { title: 'Calendario' },
  },
  {
    path: '/apps/kanban',
    component: () => import('@/pages/apps/kanban/KanbanPage.vue'),
    meta: { title: 'Kanban' },
  },
  { path: '/apps/invoice', redirect: '/apps/invoice/list' },
  {
    path: '/apps/invoice/list',
    component: () => import('@/pages/apps/invoice/list/InvoiceListPage.vue'),
    meta: { title: 'Facturas' },
  },
  {
    path: '/apps/invoice/preview/:id',
    component: () => import('@/pages/apps/invoice/preview/InvoicePreviewPage.vue'),
    meta: { title: 'Vista previa de factura' },
  },
  {
    path: '/apps/invoice/edit/:id',
    component: () => import('@/pages/apps/invoice/edit/InvoiceEditPage.vue'),
    meta: { title: 'Editar factura' },
  },
  {
    path: '/apps/invoice/add',
    component: () => import('@/pages/apps/invoice/add/InvoiceAddPage.vue'),
    meta: { title: 'Nueva factura' },
  },
  {
    path: '/apps/roles',
    component: () => import('@/pages/apps/roles/RolesPage.vue'),
    meta: { title: 'Roles' , ability: { action: 'read', subject: 'Roles' } },
  },
  {
    path: '/apps/permissions',
    component: () => import('@/pages/apps/permissions/PermissionsPage.vue'),
    meta: { title: 'Permisos' , ability: { action: 'read', subject: 'Roles' } },
  },
  {
    path: '/dashboards/analytics',
    component: () => import('@/pages/dashboards/analytics/AnalyticsDashboardPage.vue'),
    meta: { title: 'Analítica' , ability: { action: 'read', subject: 'Analytics' } },
  },
  // Estos paneles son los mismos de Apps & Pages: se reutiliza la página
  {
    path: '/dashboards/ecommerce',
    component: () => import('@/pages/apps/ecommerce/EcommerceDashboardPage.vue'),
    meta: { title: 'eCommerce' },
  },
  {
    path: '/dashboards/academy',
    component: () => import('@/pages/apps/academy/AcademyDashboardPage.vue'),
    meta: { title: 'Academia' },
  },
  {
    path: '/dashboards/logistics',
    component: () => import('@/pages/apps/logistics/LogisticsDashboardPage.vue'),
    meta: { title: 'Logística' },
  },
  {
    path: '/dashboards/crm',
    component: () => import('@/pages/dashboards/crm/CrmDashboardPage.vue'),
    meta: { title: 'CRM' },
  },
  {
    path: '/cards/basic',
    component: () => import('@/pages/cards/CardBasicPage.vue'),
    meta: { title: 'Basic Cards' },
  },
  {
    path: '/cards/advance',
    component: () => import('@/pages/cards/CardAdvancePage.vue'),
    meta: { title: 'Advance Cards' },
  },
  {
    path: '/cards/widgets',
    component: () => import('@/pages/cards/CardWidgetsPage.vue'),
    meta: { title: 'Widgets' },
  },
  {
    path: '/components/badge',
    component: () => import('@/pages/components/badge/BadgePage.vue'),
    meta: { title: 'Badge' },
  },
  {
    path: '/components/avatar',
    component: () => import('@/pages/components/avatar/AvatarPage.vue'),
    meta: { title: 'Avatar' },
  },
  {
    path: '/components/tooltip',
    component: () => import('@/pages/components/tooltip/TooltipPage.vue'),
    meta: { title: 'Tooltip' },
  },
  {
    path: '/components/tabs',
    component: () => import('@/pages/components/tabs/TabsPage.vue'),
    meta: { title: 'Tabs' },
  },
  {
    path: '/components/snackbar',
    component: () => import('@/pages/components/snackbar/SnackbarPage.vue'),
    meta: { title: 'Snackbar' },
  },
  {
    path: '/components/progress-circular',
    component: () => import('@/pages/components/progress-circular/ProgressCircularPage.vue'),
    meta: { title: 'Progress Circular' },
  },
  {
    path: '/components/timeline',
    component: () => import('@/pages/components/timeline/TimelinePage.vue'),
    meta: { title: 'Timeline' },
  },
  {
    path: '/components/progress-linear',
    component: () => import('@/pages/components/progress-linear/ProgressLinearPage.vue'),
    meta: { title: 'Progress Linear' },
  },
  {
    path: '/components/pagination',
    component: () => import('@/pages/components/pagination/PaginationPage.vue'),
    meta: { title: 'Pagination' },
  },
  {
    path: '/components/menu',
    component: () => import('@/pages/components/menu/MenuPage.vue'),
    meta: { title: 'Menu' },
  },
  {
    path: '/components/list',
    component: () => import('@/pages/components/list/ListPage.vue'),
    meta: { title: 'List' },
  },
  {
    path: '/components/expansion-panel',
    component: () => import('@/pages/components/expansion-panel/ExpansionPanelPage.vue'),
    meta: { title: 'Expansion Panel' },
  },
  {
    path: '/components/dialog',
    component: () => import('@/pages/components/dialog/DialogPage.vue'),
    meta: { title: 'Dialog' },
  },
  {
    path: '/components/chip',
    component: () => import('@/pages/components/chip/ChipPage.vue'),
    meta: { title: 'Chip' },
  },
  {
    path: '/components/button',
    component: () => import('@/pages/components/button/ButtonPage.vue'),
    meta: { title: 'Button' },
  },
  {
    path: '/components/alert',
    name: 'components-alert',
    component: () => import('@/pages/components/alert/AlertPage.vue'),
    meta: { title: 'Alert' },
  },
  {
    path: '/cards/gamification',
    component: () => import('@/pages/cards/CardGamificationPage.vue'),
    meta: { title: 'Gamification Cards' },
  },
  {
    path: '/cards/actions',
    component: () => import('@/pages/cards/CardActionsPage.vue'),
    meta: { title: 'Actions Cards' },
  },
  {
    path: '/cards/statistics',
    component: () => import('@/pages/cards/CardStatisticsPage.vue'),
    meta: { title: 'Statistics' },
  },
  {
    path: '/forms/textfield',
    component: () => import('@/pages/forms/textfield/TextFieldPage.vue'),
    meta: { title: 'Text Field' },
  },
  {
    path: '/forms/autocomplete',
    component: () => import('@/pages/forms/autocomplete/AutocompletePage.vue'),
    meta: { title: 'Autocomplete' },
  },
  {
    path: '/forms/checkbox',
    component: () => import('@/pages/forms/checkbox/CheckboxPage.vue'),
    meta: { title: 'Checkbox' },
  },
  {
    path: '/forms/radio',
    component: () => import('@/pages/forms/radio/RadioPage.vue'),
    meta: { title: 'Radio' },
  },
  {
    path: '/forms/select',
    component: () => import('@/pages/forms/select/SelectPage.vue'),
    meta: { title: 'Select' },
  },
  {
    path: '/forms/switch',
    component: () => import('@/pages/forms/switch/SwitchPage.vue'),
    meta: { title: 'Switch' },
  },
  {
    path: '/forms/combobox',
    component: () => import('@/pages/forms/combobox/ComboboxPage.vue'),
    meta: { title: 'Combobox' },
  },
  {
    path: '/forms/editors',
    component: () => import('@/pages/forms/editors/EditorsPage.vue'),
    meta: { title: 'Editors' },
  },
  {
    path: '/forms/range-slider',
    component: () => import('@/pages/forms/range-slider/RangeSliderPage.vue'),
    meta: { title: 'Range Slider' },
  },
  {
    path: '/forms/rating',
    component: () => import('@/pages/forms/rating/RatingPage.vue'),
    meta: { title: 'Rating' },
  },
  {
    path: '/forms/form-layouts',
    component: () => import('@/pages/forms/form-layouts/FormLayoutsPage.vue'),
    meta: { title: 'Form Layouts' },
  },
  {
    path: '/forms/form-wizard-numbered',
    component: () => import('@/pages/forms/form-wizard/numbered/FormWizardNumberedPage.vue'),
    meta: { title: 'Form Wizard Numbered' },
  },
  {
    path: '/forms/form-wizard-icons',
    component: () => import('@/pages/forms/form-wizard/icons/FormWizardIconsPage.vue'),
    meta: { title: 'Form Wizard Icons' },
  },
  {
    path: '/forms/form-validation',
    component: () => import('@/pages/forms/form-validation/FormValidationPage.vue'),
    meta: { title: 'Form Validation' },
  },
  {
    path: '/extensions/tour',
    component: () => import('@/pages/extensions/tour/TourPage.vue'),
    meta: { title: 'Tour' },
  },
  {
    path: '/extensions/swiper',
    component: () => import('@/pages/extensions/swiper/SwiperPage.vue'),
    meta: { title: 'Swiper' },
  },
  {
    path: '/forms/slider',
    component: () => import('@/pages/forms/slider/SliderPage.vue'),
    meta: { title: 'Slider' },
  },
  {
    path: '/forms/textarea',
    component: () => import('@/pages/forms/textarea/TextareaPage.vue'),
    meta: { title: 'Textarea' },
  },
  {
    path: '/forms/custom-input',
    component: () => import('@/pages/forms/custom-input/CustomInputPage.vue'),
    meta: { title: 'Custom Input' },
  },
  {
    path: '/forms/file-input',
    component: () => import('@/pages/forms/file-input/FileInputPage.vue'),
    meta: { title: 'File Input' },
  },
  {
    path: '/forms/date-time-picker',
    component: () => import('@/pages/forms/date-time-picker/DateTimePickerPage.vue'),
    meta: { title: 'Date Time Picker' },
  },
  // Debe ir al final: cualquier dirección que no exista muestra la página 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/misc/NotFoundPage.vue'),
    meta: { title: 'Página no encontrada', layout: 'blank' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Enlaces con #sección: baja suavemente hasta ella (dejando espacio para la barra fija)
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 90, behavior: 'smooth' }
    return { top: 0 }
  },
})

// Rutas protegidas: si el rol actual no tiene el permiso de meta.ability, va a la página 401
router.beforeEach(to => {
  const rule = to.meta.ability
  if (rule && !ability.can(rule)) return { path: '/pages/misc/not-authorized', replace: true }
})

export default router

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    layout?: 'blank' | 'front'
    ability?: ZAbilityRule
  }
}
