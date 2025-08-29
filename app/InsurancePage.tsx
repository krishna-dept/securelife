"use client";

import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
    Menu,
    X,
    Shield,
    Car,
    Home,
    Heart,
    Users,
    Phone,
    Mail,
    MapPin,
    ChevronRight,
} from "lucide-react";
import aemHeadlessClient from "../lib/aem-headless-client";
import Image from "next/image";
import { URN, AEM_HOST, CF_PREFIX } from "../config";
import type { SecurePage } from "./pageProps.d.ts";

type InsuranceProductType = {
    aueResource: string;
    icon: JSX.Element;
    title: string;
    description: string | undefined;
    features: string[];
};

export default function InsurancePage({ securePage }: { securePage: SecurePage }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    // ✅ FIXED: safe optional chaining + fallback
    const insuranceProducts: InsuranceProductType[] =
        securePage?.products?.insuranceProducts?.map((product) => ({
            aueResource: `${URN}${product._path}${CF_PREFIX}`,
            icon: (
                <Image
                    src={`${AEM_HOST}${product.productIcon?._path || ""}`}
                    alt={product.title || "Insurance product"}
                    width={120}
                    height={120}
                />
            ),
            title: product.title || "Untitled",
            description: product.description?.html || "No description available",
            features: [
                "Collision Coverage",
                "Comprehensive Coverage",
                "Liability Protection",
                "Roadside Assistance",
            ],
        })) || [];

    const faqItems = [
        {
            question: "How do I file a claim?",
            answer:
                "Filing a claim is easy! You can report a claim 24/7 through our mobile app, website, or by calling our claims hotline. Our dedicated claims team will guide you through the process and keep you updated every step of the way.",
        },
        {
            question: "What factors affect my insurance premium?",
            answer:
                "Several factors influence your premium including your coverage level, deductible amount, location, driving record (for auto), credit score, and claim history. We work with you to find the right balance of coverage and affordability.",
        },
        {
            question: "Can I bundle multiple insurance policies?",
            answer:
                "Yes! We offer significant discounts when you bundle multiple policies like auto and home insurance. Bundling not only saves you money but also simplifies your insurance management with one point of contact.",
        },
        {
            question: "How quickly are claims processed?",
            answer:
                "Most claims are processed within 3-5 business days once we receive all necessary documentation. For urgent situations, we offer expedited processing. Our goal is to get you back on your feet as quickly as possible.",
        },
        {
            question: "Do you offer 24/7 customer support?",
            answer:
                "Absolutely! Our customer service team is available 24/7 for claims reporting and emergency assistance. For general inquiries, our support hours are Monday-Friday 8AM-8PM, and Saturday 9AM-5PM.",
        },
    ];

    return (
        <div
            className="min-h-screen bg-gray-50"
            data-aue-resource={URN + securePage._path + CF_PREFIX}
            data-aue-label="Secure Page"
            data-aue-type="container"
        >
            <div>{JSON.stringify(securePage)}</div>

            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center space-x-2">
                            <Shield className="h-8 w-8 text-blue-600" />
                            <span className="text-2xl font-bold text-gray-900">
                                SecureLife Insurance
                            </span>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex space-x-8">
                            <a
                                href="#products"
                                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                            >
                                Products
                            </a>
                            <a
                                href="#about"
                                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                            >
                                About
                            </a>
                            <a
                                href="#claims"
                                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                            >
                                Claims
                            </a>
                            <a
                                href="#contact"
                                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                            >
                                Contact
                            </a>
                        </nav>

                        <div className="hidden md:flex items-center space-x-4">
                            <Button
                                variant="outline"
                                className="border-blue-600 text-blue-600 hover:bg-blue-50"
                            >
                                Login
                            </Button>
                            <Button className="bg-blue-600 hover:bg-blue-700">Get Quote</Button>
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={toggleMenu}
                            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <div className="md:hidden py-4 border-t border-gray-200">
                            <div className="flex flex-col space-y-4">
                                <a
                                    href="#products"
                                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                                >
                                    Products
                                </a>
                                <a
                                    href="#about"
                                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                                >
                                    About
                                </a>
                                <a
                                    href="#claims"
                                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                                >
                                    Claims
                                </a>
                                <a
                                    href="#contact"
                                    className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
                                >
                                    Contact
                                </a>
                                <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                                    <Button
                                        variant="outline"
                                        className="border-blue-600 text-blue-600 hover:bg-blue-50"
                                    >
                                        Login
                                    </Button>
                                    <Button className="bg-blue-600 hover:bg-blue-700">Get Quote</Button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Hero Banner */}
            <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url(https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)",
                    }}
                ></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1
                            data-aue-prop="title"
                            data-aue-label={securePage.title}
                            data-aue-type="text"
                            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
                        >
                            {securePage.title || "Protect What Matters Most"}
                        </h1>
                        <p
                            data-aue-prop="description"
                            data-aue-type="richtext"
                            data-aue-label="Page Description"
                            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed"
                        >
                            {securePage.description?.plainText ||
                                "Comprehensive insurance coverage with personalized service. Get peace of mind knowing your family, home, and future are protected."}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4"
                            >
                                Get Free Quote
                                <ChevronRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Insurance Products Cards */}
            <section id="products" className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Our Insurance Products
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Choose from our comprehensive range of insurance products designed to
                            protect every aspect of your life.
                        </p>
                    </div>

                    <div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                        data-aue-type="container"
                    >
                        {insuranceProducts.map((product, index) => (
                            <Card
                                data-aue-resource={product.aueResource}
                                data-aue-type="component"
                                data-aue-label={product.title}
                                data-aue-title={product.title}
                                key={index}
                                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md"
                            >
                                <CardHeader className="text-center pb-4">
                                    <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors duration-300">
                                        {product.icon}
                                    </div>
                                    <CardTitle className="text-xl font-bold text-gray-900">
                                        {product.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                                        {product.description}
                                    </CardDescription>
                                    <ul className="space-y-2 mb-6">
                                        {product.features.map((feature, featureIndex) => (
                                            <li
                                                key={featureIndex}
                                                className="flex items-center text-sm text-gray-600"
                                            >
                                                <ChevronRight className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                                        Learn More
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Accordion Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-gray-600">
                            Get answers to common questions about our insurance products and
                            services.
                        </p>
                    </div>

                    <Accordion type="single" collapsible className="space-y-4">
                        {faqItems.map((item, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="bg-white border border-gray-200 rounded-lg px-6 shadow-sm"
                            >
                                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600 py-6">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center space-x-2 mb-4">
                                <Shield className="h-8 w-8 text-blue-400" />
                                <span className="text-2xl font-bold">SecureLife Insurance</span>
                            </div>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Your trusted partner for comprehensive insurance coverage.
                                Protecting families and businesses for over 25 years with reliable
                                service and competitive rates.
                            </p>
                            <div className="flex space-x-4">
                                <div className="flex items-center text-gray-400">
                                    <Phone className="h-5 w-5 mr-2" />
                                    <span>1-800-SECURE</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Products</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition-colors duration-200"
                                    >
                                        Auto Insurance
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition-colors duration-200"
                                    >
                                        Home Insurance
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition-colors duration-200"
                                    >
                                        Health Insurance
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="hover:text-white transition-colors duration-200"
                                    >
                                        Life Insurance
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-start">
                                    <MapPin className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>
                                        123 Insurance Blvd
                                        <br />
                                        Suite 100
                                        <br />
                                        City, State 12345
                                    </span>
                                </li>
                                <li className="flex items-center">
                                    <Mail className="h-5 w-5 mr-2" />
                                    <span>info@securelife.com</span>
                                </li>
                                <li className="flex items-center">
                                    <Phone className="h-5 w-5 mr-2" />
                                    <span>1-800-123-4567</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © 2025 SecureLife Insurance. All rights reserved.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                            >
                                Privacy Policy
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                            >
                                Terms of Service
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                            >
                                Sitemap
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export async function getSecurePage() {
    try {
        const res = await aemHeadlessClient.getSecurePage();
        console.log(res);
        return res;
    } catch (error) {
        console.error("Error fetching AEM data:", error);
        return { notFound: true };
    }
}
