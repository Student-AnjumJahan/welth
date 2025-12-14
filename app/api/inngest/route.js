// import { serve } from "inngest/next";

// import { inngest } from "@/lib/inngest/client";
// import {
//     checkBudgetAlerts,
//     generateMonthlyReports,
//     processRecurringTransaction,
//     triggerRecurringTransactions,
// } from "@/lib/inngest/function";

// export const { GET, POST, PUT } = serve({
//     client: inngest,
//     functions: [
//         processRecurringTransaction,
//         triggerRecurringTransactions,
//         generateMonthlyReports,
//         checkBudgetAlerts,
//     ],
// });


import { inngest } from "@/lib/inngest/client";
import { checkBudgetAlerts, generateMonthlyReports, processRecurringTransaction, triggerRecurringTransactions } from "@/lib/inngest/function";
import { serve } from "inngest/next";
// import { inngest } from "../../../inngest/client";

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    /* your functions will be passed here later! */
    checkBudgetAlerts,
    triggerRecurringTransactions,
    processRecurringTransaction,
    generateMonthlyReports,
  ],
});