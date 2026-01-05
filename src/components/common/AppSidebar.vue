<template>
  <aside class="w-55 bg-gray-900 border-r border-stone-700 flex flex-col">
    <div class="h-16 flex items-center px-6 border-b border-stone-700">
      <h1 class="text-xl font-semibold text-white flex items-center space-x-2">
        <HomeIcon class="w-6 h-6 text-amber-400" />
        <span>Luna Interiors</span>
      </h1>
    </div>

    <nav class="flex-1 px-4 py-6 space-y-1">
      <NavItem to="dashboard" label="Dashboard" :icon="HomeIcon" />
      <div class="border-t border-stone-700 pt-2">
        <NavItem to="ProjectView" label="Projects" :icon="FolderIcon" />
        <NavItem to="TaskView" label="Tasks" :icon="ClipboardDocumentListIcon" />
      </div>
      <NavItem to="NotificationView" label="Notifications" :icon="BellIcon" />
      <NavItem to="MessageView" label="Messages" :icon="ChatBubbleLeftRightIcon" />
      <div class="border-t border-stone-700 pt-2">
        <NavItem to="QuotesView" label="Quotes" :icon="DocumentTextIcon" />
        <NavItem to="/invoices" label="Invoices" :icon="ReceiptPercentIcon" />
        <NavItem to="payments" label="Payments" :icon="CreditCardIcon" />
      </div>
      <div class="border-t border-stone-700 pt-2">
        <NavItem to="/profile" label="Profile" :icon="UserCircleIcon" />
      </div>
    </nav>
  </aside>
</template>

<script setup>
import NavItem from './NavItem.vue'

// Import Heroicons (outline)
import {
  HomeIcon,
  FolderIcon,
  ClipboardDocumentListIcon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  ReceiptPercentIcon,
  CreditCardIcon,
  BellIcon,
  UserCircleIcon
} from '@heroicons/vue/24/outline'
</script>
