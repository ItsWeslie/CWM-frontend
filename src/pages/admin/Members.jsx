import { useContext, useEffect, useState} from "react";
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Phone,
  User as UserIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import MembersHeader from "@/components/admin/MembersHeader";
import MembersTable from "@/components/admin/MembersTable";
import MembersDialogs from "@/components/admin/MembersDialogs";
import { DashboardDataContext } from "@/context/DashboardContext"

import api from "@/api/axiosConfig";
import { toast } from "sonner";

export default function Members() {
  const { members: data, setMembers: setData, hasFetchedMembers, setHasFetchedMembers } = useContext(DashboardDataContext)
  const [globalFilter, setGlobalFilter] = useState("");

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Selected Member state
  const [selectedMember, setSelectedMember] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    phone: "",
  });

  // Loading states
  const [isLoading, setIsLoading] = useState({
    fetch: true,
    add: false,
    edit: false,
    delete: false,
  });

  // Fetch initial data
  useEffect(() => {
    if (!hasFetchedMembers) {
      fetchMembers();
    } else {
      setIsLoading(prev => ({ ...prev, fetch: false }))
    }
  }, [hasFetchedMembers]);

  const fetchMembers = async () => {
    setIsLoading((prev) => ({ ...prev, fetch: true }));
    try {
      const response = await api.get('/admin/members');
      if (response.data.content && Array.isArray(response.data.content)) {
        setData(response.data.content);
      } else {
        setData([]);
      }
      setHasFetchedMembers(true)
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch members.");
    } finally {
      setIsLoading((prev) => ({ ...prev, fetch: false }));
    }
  };

  const columns = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${row.original.name}`}
            />
            <AvatarFallback className="text-xs">
              {row.original.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="font-medium text-foreground">{row.original.name}</div>
        </div>
      ),
    },
    {
      accessorKey: "designation",
      header: "Designation",
      cell: ({ row }) => {
        const role = row.original.designation;
        let colorClass = "bg-primary/10 text-primary border-primary/20";
        if (role.includes("Developer") || role.includes("Engineer"))
          colorClass =
            "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200";
        else if (role.includes("Manager") || role.includes("Owner"))
          colorClass =
            "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900 dark:text-amber-200";
        else if (role.includes("Designer"))
          colorClass =
            "bg-pink-100 text-pink-800 border-pink-200 dark:bg-pink-900 dark:text-pink-200";

        return (
          <Badge variant="outline" className={colorClass}>
            {role}
          </Badge>
        );
      },
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => (
        <div className="flex items-center text-muted-foreground whitespace-nowrap">
          <Phone className="mr-2 h-3.5 w-3.5" />
          {row.original.phone}
        </div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const member = row.original;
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
                onClick={() => handleOpenView(member)}
                className="cursor-pointer"
              >
                <Eye className="mr-2 h-4 w-4" /> View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleOpenEdit(member)}
                className="cursor-pointer"
              >
                <Edit className="mr-2 h-4 w-4" /> Edit Member
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleOpenDelete(member)}
                className="cursor-pointer text-red-600 focus:text-red-500"
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete Member
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      globalFilter,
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
    setFormData({ name: "", designation: "", phone: "" });
    setIsAddOpen(true);
  };

  const handleOpenView = (member) => {
    setSelectedMember(member);
    setIsViewOpen(true);
  };

  const handleOpenEdit = (member) => {
    setSelectedMember(member);
    setFormData({
      name: member.name,
      designation: member.designation,
      phone: member.phone,
    });
    setIsEditOpen(true);
  };

  const handleOpenDelete = (member) => {
    setSelectedMember(member);
    setIsDeleteOpen(true);
  };

  // API Calls
  const handleAdd = async (e) => {
    e.preventDefault();
    setIsLoading((prev) => ({ ...prev, add: true }));

    try {
      const res = await api.post('/admin/members', formData);
      if (res.data) {
        setData((prev) => [res.data, ...prev]);
        toast.success("Member added successfully");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add member.");
    } finally {
      setIsLoading((prev) => ({ ...prev, add: false }));
      setIsAddOpen(false);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setIsLoading((prev) => ({ ...prev, edit: true }));

    try {
      const selectedId = selectedMember.id || selectedMember._id;
      const res = await api.patch(`/admin/members/${selectedId}`, formData);
      if (res.data) {
        setData((prev) =>
          prev.map((m) => ((m.id || m._id) === selectedId ? res.data : m))
        );
        toast.success("Member updated successfully");
      }
    } catch{
      toast.error("Failed to update member.");
    } finally {
      setIsLoading((prev) => ({ ...prev, edit: false }));
      setIsEditOpen(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading((prev) => ({ ...prev, delete: true }));

    try {
      const selectedId = selectedMember.id || selectedMember._id;
      await api.delete(`/admin/members/${selectedId}`);
      setData((prev) => prev.filter((m) => (m.id || m._id) !== selectedId));
      toast.success("Member deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete member.");
    } finally {
      setIsLoading((prev) => ({ ...prev, delete: false }));
      setIsDeleteOpen(false);
    }
  };

  return (
    <div className="flex h-full flex-col gap-6 w-full">
      <MembersHeader
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        handleOpenAdd={handleOpenAdd}
      />

      <MembersTable table={table} columns={columns} />

      <MembersDialogs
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
        selectedMember={selectedMember}
      />
    </div>
  );
}
