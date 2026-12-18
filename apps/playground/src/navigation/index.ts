import type { ZNavItem } from '@zeros/ui'

export const navItems: ZNavItem[] = [
  {
    title: 'Dashboards',
    icon: 'house',
    children: [
      { title: 'CRM', to: '/dashboards/crm' },
      { title: 'Analytics', to: '/dashboards/analytics', ability: { action: 'read', subject: 'Analytics' } },
      { title: 'eCommerce', to: '/dashboards/ecommerce' },
      { title: 'Academy', to: '/dashboards/academy' },
      { title: 'Logistics', to: '/dashboards/logistics' },
    ],
  },
  {
    title: 'Front Pages',
    icon: 'files',
    children: [
      { title: 'Landing', to: '/front-pages/landing-page' },
      { title: 'Pricing', to: '/front-pages/pricing' },
      { title: 'Payment', to: '/front-pages/payment' },
      { title: 'Checkout', to: '/front-pages/checkout' },
      { title: 'Help Center', to: '/front-pages/help-center', match: '/front-pages/help-center' },
    ],
  },
  { heading: 'Apps & Pages', icon: 'layout-grid' },
  {
    title: 'Ecommerce',
    icon: 'shopping-cart',
    children: [
      { title: 'Dashboard', to: '/apps/ecommerce/dashboard' },
      {
        title: 'Product',
        children: [
          { title: 'List', to: '/apps/ecommerce/product/list' },
          { title: 'Add', to: '/apps/ecommerce/product/add' },
          { title: 'Category', to: '/apps/ecommerce/product/category-list' },
        ],
      },
      {
        title: 'Order',
        children: [
          { title: 'List', to: '/apps/ecommerce/order/list' },
          { title: 'Details', to: '/apps/ecommerce/order/details/9042', match: '/apps/ecommerce/order/details' },
        ],
      },
      {
        title: 'Customer',
        children: [
          { title: 'List', to: '/apps/ecommerce/customer/list' },
          { title: 'Details', to: '/apps/ecommerce/customer/details/879861', match: '/apps/ecommerce/customer/details' },
        ],
      },
      { title: 'Manage Review', to: '/apps/ecommerce/manage-review' },
      { title: 'Referrals', to: '/apps/ecommerce/referrals' },
      { title: 'Settings', to: '/apps/ecommerce/settings', match: '/apps/ecommerce/settings' },
    ],
  },
  {
    title: 'Academy',
    icon: 'graduation-cap',
    children: [
      { title: 'Dashboard', to: '/apps/academy/dashboard' },
      { title: 'My Course', to: '/apps/academy/my-course' },
      { title: 'Course Details', to: '/apps/academy/course-details' },
    ],
  },
  {
    title: 'Logistics',
    icon: 'truck',
    children: [
      { title: 'Dashboard', to: '/apps/logistics/dashboard' },
      { title: 'Fleet', to: '/apps/logistics/fleet' },
    ],
  },
  { title: 'Email', icon: 'mail', to: '/apps/email/inbox', match: '/apps/email' },
  { title: 'Chat', icon: 'messages-square', to: '/apps/chat' },
  { title: 'Calendar', icon: 'calendar', to: '/apps/calendar' },
  { title: 'Kanban', icon: 'square-kanban', to: '/apps/kanban' },
  {
    title: 'Invoice',
    icon: 'file-text',
    children: [
      { title: 'List', to: '/apps/invoice/list' },
      { title: 'Preview', to: '/apps/invoice/preview/5001', match: '/apps/invoice/preview' },
      { title: 'Edit', to: '/apps/invoice/edit/5001', match: '/apps/invoice/edit' },
      { title: 'Add', to: '/apps/invoice/add' },
    ],
  },
  {
    title: 'User',
    icon: 'user',
    children: [
      { title: 'List', to: '/apps/user/list' },
      { title: 'View', to: '/apps/user/view/1', match: '/apps/user/view' },
    ],
  },
  {
    title: 'Roles & Permissions',
    ability: { action: 'read', subject: 'Roles' },
    icon: 'lock',
    children: [
      { title: 'Roles', to: '/apps/roles' },
      { title: 'Permissions', to: '/apps/permissions' },
    ],
  },
  {
    title: 'Pages',
    icon: 'layout-panel-left',
    children: [
      { title: 'User Profile', to: '/pages/user-profile/profile', match: '/pages/user-profile' },
      { title: 'Account Settings', to: '/pages/account-settings/account', match: '/pages/account-settings' },
      { title: 'Pricing', to: '/pages/pricing' },
      { title: 'FAQ', to: '/pages/faq' },
      {
        title: 'Miscellaneous',
        children: [
          { title: 'Coming Soon', to: '/pages/misc/coming-soon' },
          { title: 'Under Maintenance', to: '/pages/misc/under-maintenance' },
          { title: 'Page Not Found - 404', to: '/pages/misc/not-found' },
          { title: 'Not Authorized - 401', to: '/pages/misc/not-authorized' },
        ],
      },
    ],
  },
  {
    title: 'Authentication',
    icon: 'shield-check',
    children: [
      {
        title: 'Login',
        children: [
          { title: 'Login v1', to: '/pages/authentication/login-v1' },
          { title: 'Login v2', to: '/pages/authentication/login-v2' },
        ],
      },
      {
        title: 'Register',
        children: [
          { title: 'Register v1', to: '/pages/authentication/register-v1' },
          { title: 'Register v2', to: '/pages/authentication/register-v2' },
          { title: 'Register Multi-Steps', to: '/pages/authentication/register-multi-steps' },
        ],
      },
      {
        title: 'Forgot Password',
        children: [
          { title: 'Forgot Password v1', to: '/pages/authentication/forgot-password-v1' },
          { title: 'Forgot Password v2', to: '/pages/authentication/forgot-password-v2' },
        ],
      },
      {
        title: 'Reset Password',
        children: [
          { title: 'Reset Password v1', to: '/pages/authentication/reset-password-v1' },
          { title: 'Reset Password v2', to: '/pages/authentication/reset-password-v2' },
        ],
      },
      {
        title: 'Two Steps',
        children: [
          { title: 'Two Steps v1', to: '/pages/authentication/two-steps-v1' },
          { title: 'Two Steps v2', to: '/pages/authentication/two-steps-v2' },
        ],
      },
    ],
  },
  {
    title: 'Wizard Examples',
    icon: 'wand-sparkles',
    children: [
      { title: 'Checkout', to: '/wizard-examples/checkout' },
      { title: 'Property Listing', to: '/wizard-examples/property-listing' },
      { title: 'Create Deal', to: '/wizard-examples/create-deal' },
    ],
  },
  { title: 'Dialog Examples', icon: 'app-window', to: '/pages/dialog-examples' },
  { heading: 'UI Elements', icon: 'swatch-book' },
  { title: 'Typography', icon: 'type', to: '/pages/typography' },
  { title: 'Icons', icon: 'face-grinning', to: '/pages/icons' },
  {
    title: 'Cards',
    icon: 'square-stack',
    children: [
      { title: 'Basic', to: '/cards/basic' },
      { title: 'Advance', to: '/cards/advance' },
      { title: 'Widgets', to: '/cards/widgets' },
      { title: 'Statistics', to: '/cards/statistics' },
      { title: 'Gamification', to: '/cards/gamification' },
      { title: 'Actions', to: '/cards/actions' },
    ],
  },
  {
    title: 'Components',
    icon: 'archive',
    children: [
      { title: 'Alert', to: '/components/alert' },
      { title: 'Avatar', to: '/components/avatar' },
      { title: 'Badge', to: '/components/badge' },
      { title: 'Button', to: '/components/button' },
      { title: 'Chip', to: '/components/chip' },
      { title: 'Dialog', to: '/components/dialog' },
      { title: 'Expansion Panel', to: '/components/expansion-panel' },
      { title: 'List', to: '/components/list' },
      { title: 'Menu', to: '/components/menu' },
      { title: 'Pagination', to: '/components/pagination' },
      { title: 'Progress Circular', to: '/components/progress-circular' },
      { title: 'Progress Linear', to: '/components/progress-linear' },
      { title: 'Snackbar', to: '/components/snackbar' },
      { title: 'Tabs', to: '/components/tabs' },
      { title: 'Timeline', to: '/components/timeline' },
      { title: 'Tooltip', to: '/components/tooltip' },
    ],
  },
  {
    title: 'Extensions',
    icon: 'puzzle',
    children: [
      { title: 'Tour', to: '/extensions/tour' },
      { title: 'Swiper', to: '/extensions/swiper' },
    ],
  },
  { heading: 'Forms & Tables', icon: 'clipboard-list' },
  {
    title: 'Form Elements',
    icon: 'circle-dot',
    children: [
      { title: 'Autocomplete', to: '/forms/autocomplete' },
      { title: 'Checkbox', to: '/forms/checkbox' },
      { title: 'Combobox', to: '/forms/combobox' },
      { title: 'Custom Input', to: '/forms/custom-input' },
      { title: 'Date Time Picker', to: '/forms/date-time-picker' },
      { title: 'Editors', to: '/forms/editors' },
      { title: 'File Input', to: '/forms/file-input' },
      { title: 'Radio', to: '/forms/radio' },
      { title: 'Range Slider', to: '/forms/range-slider' },
      { title: 'Rating', to: '/forms/rating' },
      { title: 'Select', to: '/forms/select' },
      { title: 'Slider', to: '/forms/slider' },
      { title: 'Switch', to: '/forms/switch' },
      { title: 'Textarea', to: '/forms/textarea' },
      { title: 'Text Field', to: '/forms/textfield' },
    ],
  },
  {
    title: 'Form Layouts',
    to: '/forms/form-layouts',
    icon: 'layout-panel-top',
  },
  {
    title: 'Form Wizard',
    icon: 'list-checks',
    children: [
      { title: 'Numbered', to: '/forms/form-wizard-numbered' },
      { title: 'Icons', to: '/forms/form-wizard-icons' },
    ],
  },
  {
    title: 'Form Validation',
    to: '/forms/form-validation',
    icon: 'circle-check',
  },
  {
    title: 'Tables',
    icon: 'table',
    children: [
      { title: 'Simple Table', to: '/tables/simple-table' },
      { title: 'Data Table', to: '/tables/data-table' },
    ],
  },
  { heading: 'Charts', icon: 'chart-column' },
  {
    title: 'Charts',
    icon: 'chart-column',
    children: [
      { title: 'Apex Chart', to: '/charts/apex-chart' },
      { title: 'Chartjs', to: '/charts/chartjs' },
    ],
  },
  { heading: 'Others', icon: 'ellipsis' },
  { title: 'Access Control', icon: 'shield', to: '/access-control' },
  {
    title: 'Nav Levels',
    icon: 'menu',
    children: [
      { title: 'Level 2.1', to: '/nav-levels/2.1' },
      {
        title: 'Level 2.2',
        children: [
          { title: 'Level 3.1', to: '/nav-levels/3.1' },
          { title: 'Level 3.2', to: '/nav-levels/3.2' },
        ],
      },
    ],
  },
  { title: 'Disabled Menu', icon: 'eye-off', disabled: true },
  { title: 'Documentation', icon: 'book-open', to: '/docs' },
]
