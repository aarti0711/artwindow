import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, MoreHorizontal, Plus, Loader2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

const Volunteers = () => {
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Initial mock data
    const [volunteers, setVolunteers] = useState([
        { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Event Coordinator", joinedDate: "2024-10-12" },
        { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Outreach Lead", joinedDate: "2024-09-15" },
        { id: 3, name: "Charlie Davis", email: "charlie@example.com", role: "Volunteer", joinedDate: "2024-11-01" },
    ]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "Volunteer",
        joinedDate: new Date().toISOString().split("T")[0]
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
            const newVolunteer = {
                id: volunteers.length > 0 ? Math.max(...volunteers.map(v => v.id)) + 1 : 1, // Generate a unique ID
                ...formData
            };

            setVolunteers((prev) => [newVolunteer, ...prev]);

            setIsLoading(false);
            setIsDialogOpen(false);
            toast({
                title: "Volunteer Added",
                description: `${formData.name} has been successfully added to the team.`,
            });
            // Reset form
            setFormData({
                name: "",
                email: "",
                role: "Volunteer",
                joinedDate: new Date().toISOString().split("T")[0]
            });
        }, 1000);
    };

    const handleDelete = (id: number) => {
        setVolunteers((prev) => prev.filter(v => v.id !== id));
        toast({
            title: "Volunteer Removed",
            description: "The volunteer has been removed from the list.",
            variant: "destructive",
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">All Volunteers</h3>
                    <p className="text-sm text-muted-foreground">Manage your volunteer team members</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Volunteer
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add New Volunteer</DialogTitle>
                            <DialogDescription>
                                Enter the details of the new volunteer here. Click save when you're done.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Name
                                    </Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="email" className="text-right">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="role" className="text-right">
                                        Role
                                    </Label>
                                    <Input
                                        id="role"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="col-span-3"
                                        placeholder="e.g. Event Coordinator"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="joinedDate" className="text-right">
                                        Joined
                                    </Label>
                                    <Input
                                        id="joinedDate"
                                        name="joinedDate"
                                        type="date"
                                        value={formData.joinedDate}
                                        onChange={handleChange}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Save Volunteer
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9" placeholder="Search volunteers..." />
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Joined Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {volunteers.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24">
                                    No volunteers found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            volunteers.map((volunteer) => (
                                <TableRow key={volunteer.id}>
                                    <TableCell className="font-medium">{volunteer.name}</TableCell>
                                    <TableCell>{volunteer.email}</TableCell>
                                    <TableCell>{volunteer.role}</TableCell>
                                    <TableCell>{volunteer.joinedDate}</TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                            onClick={() => handleDelete(volunteer.id)}
                                            title="Delete Volunteer"
                                        >
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default Volunteers;
