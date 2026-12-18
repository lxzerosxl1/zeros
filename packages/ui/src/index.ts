import './styles/layers.css'
import type { App } from 'vue'
import { createZerosVuetify } from './theme/vuetify'
import { applyZerosSettings } from './composables/useZerosSettings'
import ZCard from './components/ZCard.vue'
import ZMoreMenu from './components/ZMoreMenu.vue'
import ZCodeBlock from './components/ZCodeBlock.vue'
import ZCodeCard from './components/ZCodeCard.vue'
import ZTextField from './components/ZTextField.vue'
import ZAutocomplete from './components/ZAutocomplete.vue'
import ZCheckbox from './components/ZCheckbox.vue'
import ZRadio from './components/ZRadio.vue'
import ZRadioGroup from './components/ZRadioGroup.vue'
import ZSelect from './components/ZSelect.vue'
import ZSwitch from './components/ZSwitch.vue'
import ZSlider from './components/ZSlider.vue'
import ZTextarea from './components/ZTextarea.vue'
import ZCustomRadios from './components/ZCustomRadios.vue'
import ZCustomCheckboxes from './components/ZCustomCheckboxes.vue'
import ZFileInput from './components/ZFileInput.vue'
import ZDateTimePicker from './components/ZDateTimePicker.vue'
import ZChart from './components/ZChart.vue'
import ZAlert from './components/ZAlert.vue'
import ZAvatar from './components/ZAvatar.vue'
import ZBadge from './components/ZBadge.vue'
import ZDialog from './components/ZDialog.vue'
import ZLayout from './components/layout/ZLayout.vue'
import ZThemeSwitcher from './components/layout/ZThemeSwitcher.vue'
import ZUserMenu from './components/layout/ZUserMenu.vue'
import ZNotifications from './components/layout/ZNotifications.vue'
import ZNavSearch from './components/layout/ZNavSearch.vue'
import ZAvatarGroup from './components/ZAvatarGroup.vue'
import ZTrend from './components/stats/ZTrend.vue'
import ZStatHorizontal from './components/stats/ZStatHorizontal.vue'
import ZStatIconRight from './components/stats/ZStatIconRight.vue'
import ZStatCharacter from './components/stats/ZStatCharacter.vue'
import ZStatBorder from './components/stats/ZStatBorder.vue'
import ZStatVertical from './components/stats/ZStatVertical.vue'
import ZVerticalNav from './components/nav/ZVerticalNav.vue'
import ZLogo from './components/ZLogo.vue'
import ZStepper from './components/ZStepper.vue'
import ZCardActions from './components/ZCardActions.vue'
import ZCombobox from './components/ZCombobox.vue'
import ZRangeSlider from './components/ZRangeSlider.vue'
import ZRating from './components/ZRating.vue'
import ZTour from './components/ZTour.vue'
import ZKanban from './components/ZKanban.vue'
import ZDropzone from './components/ZDropzone.vue'

import 'vuetify/styles'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './styles/main.scss'

export { ZCard, ZMoreMenu, ZCodeBlock, ZCodeCard, ZTextField, ZAutocomplete, ZCheckbox, ZRadio, ZRadioGroup, ZSelect, ZSwitch, ZSlider, ZTextarea, ZCustomRadios, ZCustomCheckboxes, ZFileInput, ZDateTimePicker, ZChart, ZAlert, ZAvatar, ZAvatarGroup, ZBadge, ZDialog, ZLayout, ZThemeSwitcher, ZUserMenu, ZNotifications, ZNavSearch, ZTrend, ZStatHorizontal, ZStatIconRight, ZStatCharacter, ZStatBorder, ZStatVertical, ZVerticalNav, ZLogo, ZStepper, ZCardActions, ZCombobox, ZRangeSlider, ZRating, ZTour, ZKanban, ZDropzone, createZerosVuetify }
export type { ZTourStep } from './components/ZTour.vue'
export type { ZKanbanColumn } from './components/ZKanban.vue'
export type { ZStepperItem } from './components/ZStepper.vue'
export * from './components/nav/types'
export { createAbility, type ZAbility, type ZAbilityRule } from './composables/ability'
export type { ZMoreMenuItem } from './components/ZMoreMenu.vue'
export type { ZChoiceItem, ZChoiceGrid, ZChoiceLayout } from './components/choice/types'
export * from './theme/tokens'
export * from './utils/validators'
export { toJs } from './utils/toJs'
export { useChartColors, alpha } from './charts/useChartColors'
export type { EChartsOption } from 'echarts'
export { lucide, aliases as lucideAliases, resolveLucide, lucideIconNames } from './icons/lucide'
export * from './icons/custom/checkbox'
export * from './icons/custom/radio'

/** Plugin: app.use(createZeros()) registra Vuetify + todos los componentes Z. */
export function createZeros(options: Parameters<typeof createZerosVuetify>[0] = {}) {
  const vuetify = createZerosVuetify(options)
  return {
    install(app: App) {
      app.use(vuetify)
      // Ajustes del Theme Customizer: color primario y dirección (RTL) en toda la app
      applyZerosSettings(vuetify.theme, vuetify.locale.rtl, () => vuetify.locale.current.value)
      app.component('ZCard', ZCard)
      app.component('ZMoreMenu', ZMoreMenu)
      app.component('ZCodeBlock', ZCodeBlock)
      app.component('ZCodeCard', ZCodeCard)
      app.component('ZTextField', ZTextField)
      app.component('ZAutocomplete', ZAutocomplete)
      app.component('ZCheckbox', ZCheckbox)
      app.component('ZRadio', ZRadio)
      app.component('ZRadioGroup', ZRadioGroup)
      app.component('ZSelect', ZSelect)
      app.component('ZSwitch', ZSwitch)
      app.component('ZSlider', ZSlider)
      app.component('ZTextarea', ZTextarea)
      app.component('ZCustomRadios', ZCustomRadios)
      app.component('ZCustomCheckboxes', ZCustomCheckboxes)
      app.component('ZFileInput', ZFileInput)
      app.component('ZDateTimePicker', ZDateTimePicker)
      app.component('ZChart', ZChart)
      app.component('ZAlert', ZAlert)
      app.component('ZAvatar', ZAvatar)
      app.component('ZBadge', ZBadge)
      app.component('ZDialog', ZDialog)
      app.component('ZLayout', ZLayout)
      app.component('ZThemeSwitcher', ZThemeSwitcher)
      app.component('ZUserMenu', ZUserMenu)
      app.component('ZNotifications', ZNotifications)
      app.component('ZNavSearch', ZNavSearch)
      app.component('ZAvatarGroup', ZAvatarGroup)
      app.component('ZTrend', ZTrend)
      app.component('ZStatHorizontal', ZStatHorizontal)
      app.component('ZStatIconRight', ZStatIconRight)
      app.component('ZStatCharacter', ZStatCharacter)
      app.component('ZStatBorder', ZStatBorder)
      app.component('ZStatVertical', ZStatVertical)
      app.component('ZVerticalNav', ZVerticalNav)
      app.component('ZLogo', ZLogo)
      app.component('ZStepper', ZStepper)
      app.component('ZCardActions', ZCardActions)
      app.component('ZCombobox', ZCombobox)
      app.component('ZRangeSlider', ZRangeSlider)
      app.component('ZRating', ZRating)
      app.component('ZTour', ZTour)
      app.component('ZKanban', ZKanban)
      app.component('ZDropzone', ZDropzone)
    },
  }
}

declare module 'vue' {
  export interface GlobalComponents {
    ZCard: typeof ZCard
    ZMoreMenu: typeof ZMoreMenu
    ZCodeBlock: typeof ZCodeBlock
    ZCodeCard: typeof ZCodeCard
    ZTextField: typeof ZTextField
    ZAutocomplete: typeof ZAutocomplete
    ZCheckbox: typeof ZCheckbox
    ZRadio: typeof ZRadio
    ZRadioGroup: typeof ZRadioGroup
    ZSelect: typeof ZSelect
    ZSwitch: typeof ZSwitch
    ZSlider: typeof ZSlider
    ZTextarea: typeof ZTextarea
    ZCustomRadios: typeof ZCustomRadios
    ZCustomCheckboxes: typeof ZCustomCheckboxes
    ZFileInput: typeof ZFileInput
    ZDateTimePicker: typeof ZDateTimePicker
    ZChart: typeof ZChart
    ZAlert: typeof ZAlert
    ZAvatar: typeof ZAvatar
    ZBadge: typeof ZBadge
    ZDialog: typeof ZDialog
    ZLayout: typeof ZLayout
    ZThemeSwitcher: typeof ZThemeSwitcher
    ZUserMenu: typeof ZUserMenu
    ZNotifications: typeof ZNotifications
    ZNavSearch: typeof ZNavSearch
    ZAvatarGroup: typeof ZAvatarGroup
    ZTrend: typeof ZTrend
    ZStatHorizontal: typeof ZStatHorizontal
    ZStatIconRight: typeof ZStatIconRight
    ZStatCharacter: typeof ZStatCharacter
    ZStatBorder: typeof ZStatBorder
    ZStatVertical: typeof ZStatVertical
    ZVerticalNav: typeof ZVerticalNav
    ZLogo: typeof ZLogo
    ZStepper: typeof ZStepper
    ZCardActions: typeof ZCardActions
    ZCombobox: typeof ZCombobox
    ZRangeSlider: typeof ZRangeSlider
    ZRating: typeof ZRating
    ZTour: typeof ZTour
    ZKanban: typeof ZKanban
    ZDropzone: typeof ZDropzone
  }
}

export type { ZAvatarGroupItem } from './components/ZAvatarGroup.vue'
export type { ZUserMenuItem } from './components/layout/ZUserMenu.vue'
export type { ZNotification } from './components/layout/ZNotifications.vue'
export { useZerosTheme, readThemePreference, type ZThemePreference } from './composables/useZerosTheme'
export { useZerosSettings, resetSettings, primaryPresets, defaultSettings, type ZerosSettings, type ZLayoutMode } from './composables/useZerosSettings'
export { default as ZHorizontalNav } from './components/nav/ZHorizontalNav.vue'
export { default as ZThemeCustomizer } from './components/layout/ZThemeCustomizer.vue'
