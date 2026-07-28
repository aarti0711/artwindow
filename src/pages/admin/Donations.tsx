import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Download } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { ColumnDef } from "@tanstack/react-table";

type Donation = {
    id: number;
    donor: string;
    amount: number;
    status: "Successful" | "Pending" | "Failed";
    date: string;
}

const DONATION_DATA: Donation[] = [
    { id: 1, donor: "Donor Name 1", amount: 1000, status: "Successful", date: "Dec 19, 2024" },
    { id: 2, donor: "Donor Name 2", amount: 2000, status: "Successful", date: "Dec 18, 2024" },
    { id: 3, donor: "Donor Name 3", amount: 3000, status: "Successful", date: "Dec 17, 2024" },
    { id: 4, donor: "Donor Name 4", amount: 4000, status: "Successful", date: "Dec 16, 2024" },
    { id: 5, donor: "Donor Name 5", amount: 5000, status: "Successful", date: "Dec 15, 2024" },
];

export const columns: ColumnDef<Donation>[] = [
    {
        accessorKey: "donor",
        header: "Donor",
    },
    {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"));
            return <div className="font-medium">₹{amount.toLocaleString()}</div>;
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            return (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {row.getValue("status")}
                </span>
            )
        }
    },
    {
        accessorKey: "date",
        header: "Date",
    },
];

const Donations = () => {
    const [searchQuery, setSearchQuery] = useState("");

    // Filter donations based on search query
    const filteredDonations = DONATION_DATA.filter(donation =>
        donation.donor.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleExport = () => {
        // Define CSV headers
        const headers = ["ID", "Donor", "Amount", "Status", "Date"];

        // Convert data to CSV format
        const csvContent = [
            headers.join(","), // Header row
            ...filteredDonations.map(row =>
                `${row.id},"${row.donor}",${row.amount},${row.status},"${row.date}"`
            )
        ].join("\n");

        // Create a blob and trigger download
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);

        link.setAttribute("href", url);
        link.setAttribute("download", "donations.csv");
        link.style.visibility = "hidden";

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Donation History</h3>
                    <p className="text-sm text-muted-foreground">View and export donation records</p>
                </div>
                <Button variant="outline" onClick={handleExport}>
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        className="pl-9"
                        placeholder="Search donors..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <DataTable columns={columns} data={filteredDonations} />
        </div>
    );
};

export default Donations;
