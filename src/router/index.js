import { createWebHistory, createRouter } from "vue-router";

import Login from "@/views/auth/LoginView.vue";
import DashboardLayout from "@/layouts/DashboardLayout.vue";
import DashboardView from "@/views/DashboardView.vue";
import ProfileView from "@/views/ProfileView.vue";
import RegisterView from "@/views/auth/RegisterView.vue";
import ProjectCreateView from "@/views/projects/ProjectCreateView.vue";
import ProjectDetailView from "@/views/projects/ProjectDetailView.vue";
import ProjectView from "@/views/projects/ProjectsView.vue";
import TaskCreateView from "@/views/tasks/TaskCreateView.vue";
import TaskView from "@/views/tasks/TaskView.vue";
import TaskDetailView from "@/views/tasks/TaskDetailView.vue";
import MessageView from "@/views/messages/MessageView.vue";
import NotificationView from "@/views/NotificationView.vue";
import QuotesView from "@/views/financials/QuotesView.vue";

import CreateQuoteView from "@/views/financials/CreateQuoteView.vue";
import QuoteDetailView from "@/views/financials/QuoteDetailView.vue";
import EditQuoteView from "@/views/financials/EditQuoteView.vue";
import PaymentListView from "@/views/financials/PaymentListView.vue";
import PaymentSelectionView from "@/views/financials/PaymentSelectionView.vue";
import PaymentDetailView from "@/views/financials/PaymentDetailView.vue";
import StripeCheckout from "@/components/financial/StripeCheckout.vue";
import PayPalCheckout from "@/components/financial/PayPalCheckout.vue";
import PaymentSuccessView from "@/views/financials/PaymentSuccessView.vue";
import PaymentFailureView from "@/views/financials/PaymentFailureView.vue";

// Import invoice components
import InvoiceList from "@/views/financials/InvoiceList.vue";
import InvoiceDetail from "@/views/financials/InvoiceDetail.vue";
import InvoiceForm from "@/views/financials/InvoiceForm.vue";



const routes = [
  { path: "/", component: Login },
  { path: "/register", component: RegisterView },
  {
    path: "/",
    component: DashboardLayout,
    children: [
      {
        path: "dashboard",
        name: "DashboardView",
        component: DashboardView,
      },
      {
        path: "projectCreate",
        name: "ProjectCreateView",
        component: ProjectCreateView,
      },
      {
        path: "projectDetail/:id",
        name: "ProjectDetailView",
        component: ProjectDetailView,
      },
      {
        path: "projectView",
        name: "ProjectView",
        component: ProjectView,
      },
      {
        path: "taskCreateView",
        name: "TaskCreateView",
        component: TaskCreateView,
      },
      {
        path: "taskDetailView/:id",
        name: "TaskDetailView",
        component: TaskDetailView,
      },
      {
        path: "taskView",
        name: "TaskView",
        component: TaskView,
      },
      {
        path: "messageView",
        name: "MessageView",
        component: MessageView,
      },
      {
        path: "notificationView",
        name: "NotificationView",
        component: NotificationView,
      },
      {
        path: "/quotes/create",
        name: "quotes-create",
        component: CreateQuoteView,
      },
      {
        path: "/quotes/:id/edit",
        name: "quote-edit",
        component: EditQuoteView,
        props: true,
      },
      {
        path: "/quotes/:id",
        name: "quote-detail",
        component: QuoteDetailView,
        props: true, // recommended
      },
      {
        path: "quotesView",
        name: "QuotesView",
        component: QuotesView,
      },

      {
        path: "/payments",
        name: "payments",
        component: PaymentListView,
        meta: { requiresAuth: true },
      },
      {
        path: "/payments/new",
        name: "payment-selection",
        component: PaymentSelectionView,
        meta: { requiresAuth: true },
      },
      {
        path: "/payments/:id",
        name: "payment-detail",
        component: PaymentDetailView,
        meta: { requiresAuth: true },
      },
      {
        path: "/payments/stripe",
        name: "stripe-checkout",
        component: StripeCheckout,
        props: (route) => ({
          amount: parseFloat(route.query.amount) || 0,
          currency: route.query.currency || "usd",
          invoiceId: route.query.invoice_id || null,
        }),
        meta: { requiresAuth: true },
      },
      {
        path: "/payments/paypal",
        name: "paypal-checkout",
        component: PayPalCheckout,
        props: (route) => ({
          amount: parseFloat(route.query.amount) || 0,
          currency: route.query.currency || "USD",
          invoiceId: route.query.invoice_id || null,
        }),
        meta: { requiresAuth: true },
      },
      {
        path: "/payments/success",
        name: "payment-success",
        component: PaymentSuccessView,
      },
      {
        path: "/payments/failure",
        name: "payment-failure",
        component: PaymentFailureView,
      },
      // Invoice routes
      {
        path: "/invoices",
        name: "InvoiceList",
        component: InvoiceList,
        meta: { requiresAuth: true },
      },
      {
        path: "/invoices/create",
        name: "InvoiceCreate",
        component: InvoiceForm,
        meta: { requiresAuth: true },
      },
      {
        path: "/invoices/:id",
        name: "InvoiceDetail",
        component: InvoiceDetail,
        meta: { requiresAuth: true },
      },
      {
        path: "/invoices/:id/edit",
        name: "InvoiceEdit",
        component: InvoiceForm,
        meta: { requiresAuth: true },
      },
      {
        path: "/profile",
        name: "Profile",
        component: ProfileView,
        meta: { requiresAuth: true },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
export default router;
