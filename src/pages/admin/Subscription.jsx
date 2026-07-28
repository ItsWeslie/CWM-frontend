import React, { useState, useEffect, useMemo } from "react";
import api from "@/api/axiosConfig";
import { toast } from "sonner";
import { format } from "date-fns";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Calendar as CalendarIcon,
  ArrowUpDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

import SubscriptionHeader from "@/components/admin/SubscriptionHeader";
import SubscriptionFilters from "@/components/admin/SubscriptionFilters";
import SubscriptionTable from "@/components/admin/SubscriptionTable";
import SubscriptionDialogs from "@/components/admin/SubscriptionDialogs";
import { DashboardDataContext } from "@/context/DashboardContext";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Subscription() {
  const {
    subscriptions: data,
    setSubscriptions: setData,
    hasFetchedSubscriptions,
    setHasFetchedSubscriptions,
  } = React.useContext(DashboardDataContext);
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);

  // Filter states
  const [filterDate, setFilterDate] = useState(null);
  const [filterMonth, setFilterMonth] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Selected Subscription state
  const [selectedSubscription, setSelectedSubscription] = useState(null);

  // Initial Form Data
  const defaultFormData = {
    date: null,
    amount: "",
    memberId: "",
    paymentStatus: "",
  };
  const [formData, setFormData] = useState(defaultFormData);

  // Loading states
  const [isLoading, setIsLoading] = useState({
    fetch: true,
    add: false,
    edit: false,
    delete: false,
  });

  // Fetch initial data
  useEffect(() => {
    if (!hasFetchedSubscriptions) {
      fetchSubscriptions();
    } else {
      setIsLoading((prev) => ({ ...prev, fetch: false }));
    }
  }, [hasFetchedSubscriptions]);

  const fetchSubscriptions = async () => {
    setIsLoading((prev) => ({ ...prev, fetch: true }));
    try {
      const response = await api.get("/admin/subscriptions");
      if (response.data.content && Array.isArray(response.data.content)) {
        setData(response.data.content);
      } else {
        setData([]);
      }
      setHasFetchedSubscriptions(true);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch subscriptions.");
    } finally {
      setIsLoading((prev) => ({ ...prev, fetch: false }));
    }
  };

  // Derive unique years from data for filter dropdown
  const availableYears = useMemo(() => {
    const years = [...new Set(data.map((d) => d.year).filter(Boolean))];
    return years.sort((a, b) => b - a);
  }, [data]);

  // Filtered data based on filter controls
  const filteredData = useMemo(() => {
    let result = [...data];
    if (filterDate) {
      const filterDateStr = format(filterDate, "yyyy-MM-dd");
      result = result.filter((item) => {
        if (!item.date) return false;
        const itemDateStr = format(new Date(item.date), "yyyy-MM-dd");
        return itemDateStr === filterDateStr;
      });
    }
    if (filterMonth) {
      result = result.filter((item) => item.month === filterMonth);
    }
    if (filterYear) {
      result = result.filter(
        (item) => String(item.year) === String(filterYear),
      );
    }
    return result;
  }, [data, filterDate, filterMonth, filterYear]);

  const hasActiveFilters = filterDate || filterMonth || filterYear;

  const clearAllFilters = () => {
    setFilterDate(null);
    setFilterMonth("");
    setFilterYear("");
  };

  const columns = [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
          {row.original.id || row.original._id}
        </span>
      ),
    },
    {
      accessorKey: "date",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="px-0 font-semibold"
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const dateVal = row.original.date ? new Date(row.original.date) : null;
        return (
          <div className="flex items-center text-muted-foreground whitespace-nowrap">
            <CalendarIcon className="mr-2 h-3.5 w-3.5" />
            {dateVal ? format(dateVal, "MMM dd, yyyy") : "N/A"}
          </div>
        );
      },
    },
    {
      accessorKey: "month",
      header: "Month",
      cell: ({ row }) => (
        <span className="text-foreground">{row.original.month || "N/A"}</span>
      ),
    },
    {
      accessorKey: "year",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="px-0 font-semibold"
          >
            Year
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <span className="text-foreground">{row.original.year || "N/A"}</span>
      ),
    },
    {
      accessorKey: "amount",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="px-0 font-semibold"
          >
            Amount
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="font-semibold text-foreground">
          ₹{row.original.amount?.toLocaleString() || "0"}
        </div>
      ),
    },
    {
      accessorKey: "memberId",
      header: "Member ID",
      cell: ({ row }) => (
        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
          {row.original.memberId || "N/A"}
        </span>
      ),
    },
    {
      accessorKey: "paymentStatus",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.paymentStatus;
        const isPaid = status === "Paid";
        return (
          <Badge
            variant="outline"
            className={cn(
              isPaid
                ? "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900 dark:text-emerald-200"
                : "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200",
            )}
          >
            {status || "Unknown"}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const subscription = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => handleOpenView(subscription)}
                className="cursor-pointer"
              >
                <Eye className="mr-2 h-4 w-4" /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleOpenEdit(subscription)}
                className="cursor-pointer"
              >
                <Edit className="mr-2 h-4 w-4" /> Edit Subscription
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleOpenDelete(subscription)}
                className="cursor-pointer text-red-600 focus:text-red-500"
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete Subscription
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      globalFilter,
      sorting,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
    onGlobalFilterChange: setGlobalFilter,
  });

  // Handlers
  const handleOpenAdd = () => {
    setFormData(defaultFormData);
    setIsAddOpen(true);
  };

  const handleOpenView = (subscription) => {
    setSelectedSubscription(subscription);
    setIsViewOpen(true);
  };

  const handleOpenEdit = (subscription) => {
    setSelectedSubscription(subscription);
    setFormData({
      date: subscription.date ? new Date(subscription.date) : null,
      amount: subscription.amount || "",
      memberId: subscription.memberId || "",
      paymentStatus: subscription.paymentStatus || "",
    });
    setIsEditOpen(true);
  };

  const handleOpenDelete = (subscription) => {
    setSelectedSubscription(subscription);
    setIsDeleteOpen(true);
  };

  // API Submission Handlers
  const handleAdd = async (e) => {
    e.preventDefault();
    if (
      !formData.date ||
      !formData.amount ||
      !formData.memberId ||
      !formData.paymentStatus
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsLoading((prev) => ({ ...prev, add: true }));

    try {
      const dateObj = formData.date;
      const payload = {
        date: dateObj.toISOString(),
        month: MONTHS[dateObj.getMonth()],
        year: String(dateObj.getFullYear()),
        amount: Number(formData.amount),
        memberId: formData.memberId,
        paymentStatus: formData.paymentStatus,
      };
      const res = await api.post("/admin/subscriptions", payload);

      if (res.data) {
        setData((prev) => [res.data, ...prev]);
        toast.success("Subscription created successfully");
      }
    } catch (error) {
      const errData = error.response?.data;
      if (errData?.errors) {
        const messages = Object.values(errData.errors).join(", ");
        toast.error(messages);
      } else {
        toast.error("Failed to create subscription.");
      }
    } finally {
      setIsLoading((prev) => ({ ...prev, add: false }));
      setIsAddOpen(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    if (
      !formData.date ||
      !formData.amount ||
      !formData.memberId ||
      !formData.paymentStatus
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsLoading((prev) => ({ ...prev, edit: true }));

    try {
      const dateObj = formData.date;
      const payload = {
        date: dateObj.toISOString(),
        month: MONTHS[dateObj.getMonth()],
        year: String(dateObj.getFullYear()),
        amount: Number(formData.amount),
        memberId: formData.memberId,
        paymentStatus: formData.paymentStatus,
      };
      const selectedId = selectedSubscription.id || selectedSubscription._id;
      const res = await api.patch(`/admin/subscriptions/${selectedId}`, payload);
      if (res.data) {
        setData((prev) =>
          prev.map((sub) =>
            (sub.id || sub._id) === selectedId ? res.data : sub,
          ),
        );
        toast.success("Subscription updated successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to update subscription.",
      );
    } finally {
      setIsLoading((prev) => ({ ...prev, edit: false }));
      setIsEditOpen(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading((prev) => ({ ...prev, delete: true }));

    try {
      const selectedId = selectedSubscription.id || selectedSubscription._id;
      await api.delete(`/admin/subscriptions/${selectedId}`);
      setData((prev) =>
        prev.filter((sub) => (sub.id || sub._id) !== selectedId),
      );
      toast.success("Subscription deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Failed to delete subscription.",
      );
    } finally {
      setIsLoading((prev) => ({ ...prev, delete: false }));
      setIsDeleteOpen(false);
    }
  };

  return (
    <div className="flex h-full flex-col gap-6 w-full">
      <SubscriptionHeader
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
        hasActiveFilters={hasActiveFilters}
        activeFilterCount={
          [filterDate, filterMonth, filterYear].filter(Boolean).length
        }
        onOpenAdd={handleOpenAdd}
      />

      {showFilters && (
        <SubscriptionFilters
          filterDate={filterDate}
          setFilterDate={setFilterDate}
          filterMonth={filterMonth}
          setFilterMonth={setFilterMonth}
          filterYear={filterYear}
          setFilterYear={setFilterYear}
          availableYears={availableYears}
          MONTHS={MONTHS}
          hasActiveFilters={hasActiveFilters}
          clearAllFilters={clearAllFilters}
        />
      )}

      <SubscriptionTable
        table={table}
        columns={columns}
        isLoading={isLoading}
        handleOpenAdd={handleOpenAdd}
        filteredDataLength={filteredData.length}
      />

      <SubscriptionDialogs
        isAddOpen={isAddOpen}
        setIsAddOpen={setIsAddOpen}
        handleAdd={handleAdd}
        isEditOpen={isEditOpen}
        setIsEditOpen={setIsEditOpen}
        handleEdit={handleEdit}
        isViewOpen={isViewOpen}
        setIsViewOpen={setIsViewOpen}
        isDeleteOpen={isDeleteOpen}
        setIsDeleteOpen={setIsDeleteOpen}
        handleDelete={handleDelete}
        formData={formData}
        setFormData={setFormData}
        isLoading={isLoading}
        selectedSubscription={selectedSubscription}
      />
    </div>
  );
}
