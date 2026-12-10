<template>
  <span class="feature-icon" aria-hidden="true">
    <component :is="icons[name]" :size="22" :stroke-width="2" />
  </span>
</template>

<script setup>
// Only the icons listed here end up in the bundle
import {
  Activity, BadgeCheck, BellOff, BellRing, BookOpen, Boxes, ChartCandlestick, ChartColumn, ChartLine,
  Cookie, CreditCard, EyeOff, FileVideo, Gauge, Images, MapPin, Phone, SquareSplitHorizontal, Globe, Handshake, HeartPulse, History, Languages, Layers, LayoutDashboard,
  LayoutTemplate, ListFilter, Lock, LogIn, Move, Newspaper, PersonStanding, Radio, RefreshCw, Repeat,
  ScanBarcode, Search, Server, ShieldCheck, ShoppingBag, Smartphone, Star, Store, Tag, Tags, Ticket,
  Trophy, Truck, UserRound, Users, VolumeX, Webhook, Zap
} from '@lucide/vue'

defineProps({
  name: { type: String, required: true }
})

const icons = {
  activity: Activity, 'badge-check': BadgeCheck, 'bell-off': BellOff, 'bell-ring': BellRing,
  'book-open': BookOpen, boxes: Boxes, 'chart-candlestick': ChartCandlestick, 'chart-column': ChartColumn,
  'chart-line': ChartLine, 'credit-card': CreditCard, 'eye-off': EyeOff, globe: Globe, handshake: Handshake,
  'heart-pulse': HeartPulse, history: History, languages: Languages, layers: Layers,
  'layout-dashboard': LayoutDashboard, 'layout-template': LayoutTemplate, 'list-filter': ListFilter,
  'log-in': LogIn, newspaper: Newspaper, radio: Radio, 'refresh-cw': RefreshCw, 'scan-barcode': ScanBarcode,
  search: Search, server: Server, 'shield-check': ShieldCheck, 'shopping-bag': ShoppingBag,
  smartphone: Smartphone, star: Star, store: Store, tag: Tag, tags: Tags, ticket: Ticket, trophy: Trophy,
  truck: Truck, 'user-round': UserRound, webhook: Webhook, zap: Zap,
  'file-video': FileVideo, lock: Lock, move: Move, 'person-standing': PersonStanding, repeat: Repeat,
  users: Users, 'volume-x': VolumeX, cookie: Cookie, gauge: Gauge, images: Images, 'map-pin': MapPin,
  phone: Phone, 'square-split-horizontal': SquareSplitHorizontal
}
</script>
