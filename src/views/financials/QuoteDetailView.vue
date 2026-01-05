<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Loading State -->
      <div v-if="quoteStore.loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="text-gray-600 mt-4">Loading quote...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="quoteStore.error" class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
        {{ quoteStore.error }}
      </div>

      <!-- Quote Details -->
      <div v-else-if="quote" class="space-y-6">
        <!-- Header -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <button
              @click="$router.push('/quotesView')"
              class="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div>
              <h1 class="text-3xl font-bold text-gray-900">{{ quote.quote_number }}</h1>
              <p class="text-gray-600 mt-1">Created {{ formatDate(quote.created_at) }}</p>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex space-x-2">
            <button
              @click="handlePrint"
              class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>Print</span>
            </button>
            <button
              @click="$router.push(`/quotes/${quote.id}/edit`)"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center space-x-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>Edit</span>
            </button>
          </div>
        </div>

        <!-- Quote Info Card -->
        <div class="bg-white rounded-lg shadow-sm p-6 print:shadow-none">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 class="text-sm font-medium text-gray-500 mb-2">Quote Number</h3>
              <p class="text-lg font-semibold text-gray-900">{{ quote.quote_number }}</p>
            </div>

            <div>
              <h3 class="text-sm font-medium text-gray-500 mb-2">Status</h3>
              <span :class="getStatusClass(quote.status)" class="px-3 py-1 rounded-full text-sm font-medium inline-block">
                {{ quote.status || 'draft' }}
              </span>
            </div>

            <div>
              <h3 class="text-sm font-medium text-gray-500 mb-2">Project ID</h3>
              <p class="text-gray-900">{{ quote.project_id }}</p>
            </div>

            <div>
              <h3 class="text-sm font-medium text-gray-500 mb-2">Valid Until</h3>
              <p class="text-gray-900">{{ quote.valid_until ? formatDate(quote.valid_until) : 'N/A' }}</p>
            </div>

            <div v-if="quote.notes" class="md:col-span-2">
              <h3 class="text-sm font-medium text-gray-500 mb-2">Notes</h3>
              <p class="text-gray-900 whitespace-pre-wrap">{{ quote.notes }}</p>
            </div>
          </div>
        </div>

        <!-- Items Table -->
        <div class="bg-white rounded-lg shadow-sm overflow-hidden print:shadow-none">
          <div class="p-6 border-b">
            <h2 class="text-xl font-semibold text-gray-900">Quote Items</h2>
          </div>

          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Unit Price
                  </th>
                  <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="item in items" :key="item.id">
                  <td class="px-6 py-4 text-sm text-gray-900">
                    {{ item.description }}
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-600 text-center">
                    {{ item.quantity }}
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-900 text-right">
                    ${{ formatCurrency(item.unit_price) }}
                  </td>
                  <td class="px-6 py-4 text-sm font-semibold text-gray-900 text-right">
                    ${{ formatCurrency(item.total) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Summary -->
          <div class="bg-gray-50 px-6 py-4">
            <div class="max-w-md ml-auto space-y-2">
              <div class="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span class="font-semibold">${{ formatCurrency(quote.subtotal) }}</span>
              </div>
              <div class="flex justify-between text-gray-700">
                <span>Tax:</span>
                <span class="font-semibold">${{ formatCurrency(quote.tax) }}</span>
              </div>
              <div class="flex justify-between text-gray-700">
                <span>Discount:</span>
                <span class="font-semibold text-red-600">-${{ formatCurrency(quote.discount) }}</span>
              </div>
              <div class="border-t pt-2 flex justify-between text-lg font-bold text-gray-900">
                <span>Total:</span>
                <span>${{ formatCurrency(quote.total) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Timestamps -->
        <div class="bg-white rounded-lg shadow-sm p-6 print:hidden">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span class="text-gray-500">Created:</span>
              <span class="ml-2 text-gray-900">{{ formatDateTime(quote.created_at) }}</span>
            </div>
            <div>
              <span class="text-gray-500">Last Updated:</span>
              <span class="ml-2 text-gray-900">{{ formatDateTime(quote.updated_at) }}</span>
            </div>
            <div v-if="quote.created_by">
              <span class="text-gray-500">Created By:</span>
              <span class="ml-2 text-gray-900">{{ quote.created_by }}</span>
            </div>
          </div>
        </div>

        <!-- Delete Button -->
        <div class="flex justify-end print:hidden">
          <button
            @click="handleDelete"
            class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
          >
            Delete Quote
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuoteStore } from '@/stores/quote'

const route = useRoute()
const router = useRouter()
const quoteStore = useQuoteStore()

const quoteId = route.params.id

const quote = computed(() => quoteStore.currentQuote)
const items = computed(() => quoteStore.quoteItems)

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value || 0)
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getStatusClass = (status) => {
  const classes = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-500'
  }
  return classes[status] || classes.draft
}

const handlePrint = () => {
  window.print()
}

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this quote? This action cannot be undone.')) {
    try {
      await quoteStore.deleteQuote(quoteId)
      alert('Quote deleted successfully')
      router.push('/quotesView')
    } catch (error) {
      alert('Failed to delete quote')
    }
  }
}

onMounted(async () => {
  await quoteStore.fetchQuote(quoteId)
})
</script>

<style>
@media print {
  body * {
    visibility: hidden;
  }
  
  .print\:shadow-none,
  .print\:shadow-none * {
    visibility: visible;
  }
  
  .print\:hidden {
    display: none !important;
  }
}
</style>