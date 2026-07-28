import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, MapPin, Calendar as CalendarIcon, Clock, Loader2 } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { ColumnDef } from "@tanstack/react-table";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

type Trip = {
    id: number;
    destination: string;
    startDate: string;
    duration: string;
    status: "Open" | "Full" | "Completed";
    capacity: string;
}

const TRIPS_DATA: Trip[] = [
    { id: 1, destination: "Himalayan Trek", startDate: "Apr 10, 2025", duration: "7 Days", status: "Open", capacity: "12/20" },
    { id: 2, destination: "Rajasthan Heritage Tour", startDate: "Feb 15, 2025", duration: "5 Days", status: "Full", capacity: "15/15" },
    { id: 3, destination: "Goa Art Retreat", startDate: "Mar 01, 2025", duration: "4 Days", status: "Open", capacity: "8/12" },
    { id: 4, destination: "Kerala Backwaters", startDate: "Dec 10, 2024", duration: "6 Days", status: "Completed", capacity: "18/18" },
];

export const columns: ColumnDef<Trip>[] = [
    {
        accessorKey: "destination",
        header: "Destination",
        cell: ({ row }) => (
            <div className="flex items-center font-medium">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                {row.getValue("destination")}
            </div>
        ),
    },
    {
        accessorKey: "startDate",
        header: "Start Date",
        cell: ({ row }) => (
            <div className="flex items-center text-muted-foreground">
                <CalendarIcon className="mr-2 h-3 w-3" />
                {row.getValue("startDate")}
            </div>
        )
    },
    {
        accessorKey: "duration",
        header: "Duration",
        cell: ({ row }) => (
            <div className="flex items-center text-muted-foreground">
                <Clock className="mr-2 h-3 w-3" />
                {row.getValue("duration")}
            </div>
        )
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string;
            let colorClass = "bg-gray-100 text-gray-800";
            if (status === "Open") colorClass = "bg-green-100 text-green-800";
            if (status === "Full") colorClass = "bg-orange-100 text-orange-800";
            if (status === "Completed") colorClass = "bg-blue-100 text-blue-800";

            return (
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
                    {status}
                </span>
            )
        }
    },
    {
        accessorKey: "capacity",
        header: "Capacity",
    },
];

const Trips = () => {
    const { toast } = useToast();
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [date, setDate] = useState<Date>();

    const [searchQuery, setSearchQuery] = useState("");
    const [trips, setTrips] = useState<Trip[]>(TRIPS_DATA);

    const [formData, setFormData] = useState({
        destination: "",
        duration: "",
        capacity: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            const newTrip: Trip = {
                id: trips.length > 0 ? Math.max(...trips.map(t => t.id)) + 1 : 1,
                destination: formData.destination,
                startDate: date ? format(date, "MMM dd, yyyy") : "TBD",
                duration: formData.duration,
                status: "Open",
                capacity: `0/${formData.capacity}`
            };

            setTrips(prev => [newTrip, ...prev]);

            setIsLoading(false);
            setIsSheetOpen(false);
            toast({
                title: "Trip Created",
                description: `${formData.destination} trip has been successfully created.`,
            });

            // Reset form
            setFormData({
                destination: "",
                duration: "",
                capacity: ""
            });
            setDate(undefined);
        }, 1000);
    };

    const filteredTrips = trips.filter(trip =>
        trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Trips Management</h3>
                    <p className="text-sm text-muted-foreground">Organize and manage volunteer trips</p>
                </div>

                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Trip
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[400px] sm:w-[540px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle>Create New Trip</SheetTitle>
                            <SheetDescription>
                                Fill in the details to organize a new trip. Click save when you're done.
                            </SheetDescription>
                        </SheetHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 py-6">
                            <div className="space-y-2">
                                <Label htmlFor="destination">Destination</Label>
                                <Input
                                    id="destination"
                                    name="destination"
                                    value={formData.destination}
                                    onChange={handleChange}
                                    placeholder="Ex: Himalayan Base Camp"
                                    required
                                />
                            </div>

                            <div className="space-y-2 flex flex-col">
                                <Label className="mb-2">Start Date</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {date ? format(date, "dd/MM/yyyy") : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="duration">Duration</Label>
                                    <Input
                                        id="duration"
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleChange}
                                        placeholder="Ex: 5 Days"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="capacity">Capacity</Label>
                                    <Input
                                        id="capacity"
                                        name="capacity"
                                        type="number"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        placeholder="Ex: 20"
                                        required
                                    />
                                </div>
                            </div>



                            <SheetFooter>
                                <Button type="submit" disabled={isLoading} className="w-full">
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Create Trip
                                </Button>
                            </SheetFooter>
                        </form>
                    </SheetContent>
                </Sheet>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        className="pl-9"
                        placeholder="Search trips..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <DataTable columns={columns} data={filteredTrips} />
        </div>
    );
};

export default Trips;
