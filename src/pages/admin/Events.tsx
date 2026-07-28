import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, MapPin, Calendar as CalendarIcon, Loader2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

type Event = {
    id: number;
    name: string;
    location: string;
    date: string;
    status: "Upcoming" | "Completed" | "Cancelled";
    attendees: number;
}

const EVENTS_DATA: Event[] = [
    { id: 1, name: "Art Workshop 2024", location: "City Art Center", date: "Dec 25, 2024", status: "Upcoming", attendees: 45 },
    { id: 2, name: "Community Painting", location: "Central Park", date: "Dec 30, 2024", status: "Upcoming", attendees: 120 },
    { id: 3, name: "Charity Gala", location: "Grand Hotel", date: "Jan 05, 2025", status: "Upcoming", attendees: 200 },
    { id: 4, name: "Exhibition Opening", location: "Modern Gallery", date: "Nov 15, 2024", status: "Completed", attendees: 85 },
    { id: 5, name: "Outdoor Sketching", location: "River Side", date: "Nov 10, 2024", status: "Cancelled", attendees: 0 },
];

export const columns: ColumnDef<Event>[] = [
    {
        accessorKey: "name",
        header: "Event Name",
        cell: ({ row }) => <div className="font-medium">{row.getValue("name")}</div>,
    },
    {
        accessorKey: "location",
        header: "Location",
        cell: ({ row }) => {
            return (
                <div className="flex items-center text-muted-foreground">
                    <MapPin className="mr-1 h-3 w-3" />
                    {row.getValue("location")}
                </div>
            )
        }
    },
    {
        accessorKey: "date",
        header: "Date",
        cell: ({ row }) => {
            return (
                <div className="flex items-center text-muted-foreground">
                    <CalendarIcon className="mr-1 h-3 w-3" />
                    {row.getValue("date")}
                </div>
            )
        }
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string;
            let colorClass = "bg-gray-100 text-gray-800";
            if (status === "Upcoming") colorClass = "bg-blue-100 text-blue-800";
            if (status === "Completed") colorClass = "bg-green-100 text-green-800";
            if (status === "Cancelled") colorClass = "bg-red-100 text-red-800";

            return (
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
                    {status}
                </span>
            )
        }
    },
    {
        accessorKey: "attendees",
        header: "Attendees",
    },
];

const Events = () => {
    const { toast } = useToast();
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [date, setDate] = useState<Date>();

    const [searchQuery, setSearchQuery] = useState("");

    // Initial mock data state
    const [events, setEvents] = useState<Event[]>(EVENTS_DATA);

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.status.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const [formData, setFormData] = useState({
        name: "",
        location: "",
        description: "",
        capacity: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            const newEvent: Event = {
                id: events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1,
                name: formData.name,
                location: formData.location,
                date: date ? format(date, "MMM dd, yyyy") : "TBD", // Match existing format style
                status: "Upcoming",
                attendees: 0
            };

            setEvents(prev => [newEvent, ...prev]);

            setIsLoading(false);
            setIsSheetOpen(false);
            toast({
                title: "Event Created",
                description: `${formData.name} has been successfully scheduled for ${date ? format(date, "dd/MM/yyyy") : ""}.`,
            });
            // Reset form
            setFormData({
                name: "",
                location: "",
                description: "",
                capacity: ""
            });
            setDate(undefined);
        }, 1000);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Events Management</h3>
                    <p className="text-sm text-muted-foreground">Create and manage your events</p>
                </div>

                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Event
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[400px] sm:w-[540px] overflow-y-auto">
                        <SheetHeader>
                            <SheetTitle>Create New Event</SheetTitle>
                            <SheetDescription>
                                Fill in the details to schedule a new event. Click save when you're done.
                            </SheetDescription>
                        </SheetHeader>
                        <form onSubmit={handleSubmit} className="space-y-6 py-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Event Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Ex: Annual Art Workshop"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Ex: City Community Hall"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2 flex flex-col">
                                    <Label className="mb-2">Date</Label>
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
                                <div className="space-y-2">
                                    <Label htmlFor="capacity">Capacity</Label>
                                    <Input
                                        id="capacity"
                                        name="capacity"
                                        type="number"
                                        value={formData.capacity}
                                        onChange={handleChange}
                                        placeholder="Ex: 50"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Provide details about the event..."
                                    className="min-h-[100px]"
                                />
                            </div>
                            <SheetFooter>
                                <Button type="submit" disabled={isLoading} className="w-full">
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Create Event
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
                        placeholder="Search events..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <DataTable columns={columns} data={filteredEvents} />
        </div>
    );
};

export default Events;
