import React, { createContext, useState } from "react";

export const DashboardDataContext = createContext();

export function DashboardDataProvider({ children }) {
  // Members
  const [members, setMembers] = useState([]);
  const [hasFetchedMembers, setHasFetchedMembers] = useState(false);

  // Events
  const [events, setEvents] = useState([]);
  const [hasFetchedEvents, setHasFetchedEvents] = useState(false);

  // Subscriptions
  const [subscriptions, setSubscriptions] = useState([]);
  const [hasFetchedSubscriptions, setHasFetchedSubscriptions] = useState(false);

  // Accounts
  const [accountTransactions, setAccountTransactions] = useState([]);
  const [accountPayments, setAccountPayments] = useState([]);
  const [accountSummary, setAccountSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [hasFetchedAccounts, setHasFetchedAccounts] = useState(false);

  // Cash Ledger
  const [ledgerSubscriptions, setLedgerSubscriptions] = useState([]);
  const [ledgerSummary, setLedgerSummary] = useState({ totalAmount: 0, totalPaid: 0, totalPending: 0 });
  const [hasFetchedLedger, setHasFetchedLedger] = useState(false);

  return (
    <DashboardDataContext.Provider
      value={{
        members, setMembers, hasFetchedMembers, setHasFetchedMembers,
        events, setEvents, hasFetchedEvents, setHasFetchedEvents,
        subscriptions, setSubscriptions, hasFetchedSubscriptions, setHasFetchedSubscriptions,
        accountTransactions, setAccountTransactions,
        accountPayments, setAccountPayments,
        accountSummary, setAccountSummary,
        hasFetchedAccounts, setHasFetchedAccounts,
        ledgerSubscriptions, setLedgerSubscriptions,
        ledgerSummary, setLedgerSummary,
        hasFetchedLedger, setHasFetchedLedger
      }}
    >
      {children}
    </DashboardDataContext.Provider>
  );
}
