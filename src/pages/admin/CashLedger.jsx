import React, { useState, useEffect, useMemo, useContext } from "react";
import api from "@/api/axiosConfig";
import { toast } from "sonner";
import { format } from "date-fns";
import CashLedgerHeader from "@/components/admin/CashLedgerHeader";
import CashLedgerSummaryCards from "@/components/admin/CashLedgerSummaryCards";
import CashLedgerRecentSubscriptions from "@/components/admin/CashLedgerRecentSubscriptions";
import CashLedgerPieChart from "@/components/admin/CashLedgerPieChart";
import CashLedgerDialogs from "@/components/admin/CashLedgerDialogs";
import { DashboardDataContext } from "@/context/DashboardContext";

const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER"
];

export default function CashLedger() {
  // ─── Data States ──────────────────────────────────────────
  const {
    ledgerSubscriptions: subscriptions,
    setLedgerSubscriptions: setSubscriptions,
    ledgerSummary: summary,
    setLedgerSummary: setSummary,
    hasFetchedLedger,
    setHasFetchedLedger,
  } = useContext(DashboardDataContext);

  // ─── Download Report States ───────────────────────────────
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [reportFromDate, setReportFromDate] = useState(null);
  const [reportToDate, setReportToDate] = useState(null);
  const [reportMonth, setReportMonth] = useState("");
  const [reportYear, setReportYear] = useState("");
  const [reportValidation, setReportValidation] = useState("");

  // Loading states
  const [isLoading, setIsLoading] = useState({ fetch: true, download: false });

  // ─── Fetch Data ───────────────────────────────────────────
  useEffect(() => {
    if (!hasFetchedLedger) {
      fetchLedgerData();
    } else {
      setIsLoading((prev) => ({ ...prev, fetch: false }));
    }
  }, [hasFetchedLedger]);

  const fetchLedgerData = async () => {
    setIsLoading((prev) => ({ ...prev, fetch: true }));
    try {
      const res = await api.get("/admin/cash-ledger");

      if (res.data) {
        setSubscriptions(res.data.subscriptions || []);
        setSummary(res.data.summary || { totalAmount: 0, totalPaid: 0, totalPending: 0 });
      } else {
        throw new Error("Failed to fetch ledger data");
      }
      setHasFetchedLedger(true);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch ledger data.");
    } finally {
      setIsLoading((prev) => ({ ...prev, fetch: false }));
    }
  };

  // ─── Pie Chart ────────────────────────────────────────────
  const pieChartData = useMemo(
    () => [
      { name: "Paid", value: summary.totalPaid, fill: "var(--color-paid)" },
      {
        name: "Pending",
        value: summary.totalPending,
        fill: "var(--color-pending)",
      },
    ],
    [summary],
  );

  const chartConfig = {
    paid: {
      label: "Paid",
      color: "oklch(0.65 0.18 145)",
    },
    pending: {
      label: "Pending",
      color: "oklch(0.7 0.15 70)",
    },
  };

  // ─── Download Report Handlers ─────────────────────────────
  const handleOpenDownload = () => {
    setReportFromDate(null);
    setReportToDate(null);
    setReportMonth("");
    setReportYear("");
    setReportValidation("");
    setIsDownloadOpen(true);
  };

  const validateReportForm = () => {
    // If from date is selected, to date is required
    if (reportFromDate && !reportToDate) {
      return "Please select a 'To' date when 'From' date is selected.";
    }
    // If to date is selected, from date is required
    if (reportToDate && !reportFromDate) {
      return "Please select a 'From' date when 'To' date is selected.";
    }
    // If from date is after to date
    if (reportFromDate && reportToDate && reportFromDate > reportToDate) {
      return "'From' date must be before 'To' date.";
    }
    // If month is selected, year is required
    if (reportMonth && !reportYear) {
      return "Please select a year when a month is selected.";
    }
    return "";
  };

  const handleDownloadReport = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const validationError = validateReportForm();
    if (validationError) {
      setReportValidation(validationError);
      return;
    }
    setReportValidation("");
    setIsLoading((prev) => ({ ...prev, download: true }));

    try {
      const payload = {};
      if (reportFromDate) payload.fromDate = reportFromDate.toISOString();
      if (reportToDate) payload.toDate = reportToDate.toISOString();
      if (reportMonth) payload.month = reportMonth;
      if (reportYear) payload.year = reportYear;

      const res = await api.post("/admin/reports/download", payload, {
        responseType: "blob",
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `cash-ledger-report-${format(new Date(), "yyyy-MM-dd")}.xlsx`,
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Report downloaded successfully!");
      setIsDownloadOpen(false);
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Failed to download report. API may not be available yet.",
      );
    } finally {
      setIsLoading((prev) => ({ ...prev, download: false }));
    }
  };

  // Available years for report dropdown
  const availableYears = useMemo(() => {
    const years = [
      ...new Set(subscriptions.map((d) => d.year).filter(Boolean)),
    ];
    if (years.length === 0) return ["2026", "2025", "2024"];
    return years.sort((a, b) => b - a);
  }, [subscriptions]);

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="flex h-full flex-col gap-6 w-full">
      <CashLedgerHeader handleOpenDownload={handleOpenDownload} />

      <CashLedgerSummaryCards summary={summary} />

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-[1fr_320px] items-stretch">
        <CashLedgerRecentSubscriptions
          isLoading={isLoading}
          subscriptions={subscriptions}
        />

        <CashLedgerPieChart
          summary={summary}
          pieChartData={pieChartData}
          chartConfig={chartConfig}
        />
      </div>

      <CashLedgerDialogs
        isDownloadOpen={isDownloadOpen}
        setIsDownloadOpen={setIsDownloadOpen}
        reportFromDate={reportFromDate}
        setReportFromDate={setReportFromDate}
        reportToDate={reportToDate}
        setReportToDate={setReportToDate}
        reportMonth={reportMonth}
        setReportMonth={setReportMonth}
        reportYear={reportYear}
        setReportYear={setReportYear}
        reportValidation={reportValidation}
        setReportValidation={setReportValidation}
        handleDownloadReport={handleDownloadReport}
        isLoading={isLoading}
        availableYears={availableYears}
        MONTHS={MONTHS}
      />
    </div>
  );
}
