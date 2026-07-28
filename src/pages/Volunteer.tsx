import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast"; // Assuming this exists based on ui folder content
import { Label } from "@/components/ui/label";

const Volunteer = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        interests: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast({
                title: "Application Received!",
                description: "Thank you for volunteering. We will contact you soon.",
            });
            setFormData({
                name: "",
                email: "",
                phone: "",
                interests: "",
                message: "",
            });
        }, 1500);
    };

    return (
        <Layout>
            <div className="bg-background min-h-screen py-20 px-4">
                <div className="container mx-auto max-w-2xl">
                    <div className="text-center mb-10">
                        <h1 className="font-display text-4xl font-bold mb-4">Join Our Team</h1>
                        <p className="text-muted-foreground text-lg">
                            Become a volunteer and help us preserve cultural heritage in Ahmedabad.
                        </p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Volunteer Application</CardTitle>
                            <CardDescription>
                                Please fill out the form below to get started.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="john@example.com"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+91 9876543210"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="interests">Area of Interest</Label>
                                    <Input
                                        id="interests"
                                        name="interests"
                                        placeholder="e.g., Event Management, Photography, Research"
                                        value={formData.interests}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Why do you want to volunteer?</Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell us a bit about yourself..."
                                        className="min-h-[120px]"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                    />
                                </div>

                                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                                    {loading ? "Submitting..." : "Submit Application"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default Volunteer;
