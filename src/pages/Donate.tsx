import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Landmark, QrCode, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Donate = () => {
    return (
        <Layout>
            <div className="bg-background min-h-screen">
                {/* Hero Section */}
                <div className="relative bg-accent/5 py-20 px-4">
                    <div className="container mx-auto text-center max-w-3xl">
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground">
                            Support The Artwindow Foundation
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                            Your contribution helps us preserve cultural heritage, support local artists, and create
                            vibrant community events. Every donation makes a difference.
                        </p>
                        <Button size="lg" variant="warm" className="rounded-full px-8">
                            Make a Donation <Heart className="ml-2 w-5 h-5 fill-current" />
                        </Button>
                    </div>
                </div>

                {/* Impact Section */}
                <div className="container mx-auto px-4 py-16">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <Card className="bg-card border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 text-xl">
                                    <span className="p-3 bg-primary/10 rounded-full text-primary">
                                        🎨
                                    </span>
                                    Support Artists
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                Help provide resources, workshops, and platforms for local talent to showcase their work.
                            </CardContent>
                        </Card>
                        <Card className="bg-card border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 text-xl">
                                    <span className="p-3 bg-primary/10 rounded-full text-primary">
                                        🏛️
                                    </span>
                                    Preserve Heritage
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                Fund heritage walks and documentation projects that keep our cultural history alive.
                            </CardContent>
                        </Card>
                        <Card className="bg-card border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3 text-xl">
                                    <span className="p-3 bg-primary/10 rounded-full text-primary">
                                        🎭
                                    </span>
                                    Community Events
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                Enable free or subsidized access to cultural events for the wider community.
                            </CardContent>
                        </Card>
                    </div>

                    {/* Donation Methods */}
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="font-display text-3xl font-semibold mb-4">Ways to Donate</h2>
                            <p className="text-muted-foreground">Choose the method that works best for you.</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Bank Transfer */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Landmark className="w-5 h-5 text-primary" />
                                        Bank Transfer
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="p-4 bg-muted/50 rounded-lg space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Bank Name:</span>
                                            <span className="font-medium">HDFC Bank</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Account Name:</span>
                                            <span className="font-medium">The Artwindow Foundation</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Account Number:</span>
                                            <span className="font-medium">50200012345678</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">IFSC Code:</span>
                                            <span className="font-medium">HDFC0001234</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Branch:</span>
                                            <span className="font-medium">Maninagar, Ahmedabad</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground text-center">
                                        Please share payment screenshot on WhatsApp for receipt.
                                    </p>
                                </CardContent>
                            </Card>

                            {/* UPI / QR Code */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <QrCode className="w-5 h-5 text-primary" />
                                        Scan to Pay
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center space-y-4">
                                    <div className="w-48 h-48 bg-muted flex items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/20">
                                        <div className="text-center p-4">
                                            <p className="text-sm text-muted-foreground mb-2">UPI QR Code</p>
                                            {/* Placeholder for actual QR code image */}
                                            <div className="w-32 h-32 bg-foreground/10 mx-auto rounded flex items-center justify-center">
                                                <QrCode className="w-12 h-12 text-muted-foreground/50" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <p className="font-medium">theartwindow@hdfcbank</p>
                                        <p className="text-xs text-muted-foreground">Accepts GPay, PhonePe, Paytm, etc.</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Contact CTA */}
                    <div className="mt-20 text-center bg-primary/5 rounded-2xl p-8 md:p-12">
                        <h3 className="text-2xl font-semibold mb-4">Have questions about donation?</h3>
                        <p className="text-muted-foreground mb-6">
                            We are happy to assist you with any queries regarding tax benefits or corporate partnerships.
                        </p>
                        <Button variant="outline" asChild>
                            <Link to="/contact">
                                Contact Us <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Donate;
