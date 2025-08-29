import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getSecurePage } from "../page";
import aemHeadlessClient from "@/lib/aem-headless-client";
import { InsuranceProduct } from "../pageProps";
import { AEM_HOST, CF_SUFFIX, URN } from "@/config";
import { toKebabCase } from "@/lib/utils";
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface SlugObj {
    slugUrl: string;
    slug: string;
}

interface SlugPageProps {
    params: { slug: string };
}

function generaeSlugObj() {
    let slugObj: SlugObj[] | null = null;
    return async () => {
        if (slugObj === null) {
            const res = await getSecurePage();
            slugObj = res.products.insuranceProducts.map((product: InsuranceProduct) => ({
                slugUrl: toKebabCase(product.title),
                slug: product.title
            }));

            return slugObj;
        }

        return slugObj;
    }
}

export async function generateStaticParams() {
    const slugObj = await generaeSlugObj()();
    if (slugObj && slugObj.length > 0) {
        return slugObj.map((post) => ({
            slug: post.slugUrl,
        }));
    }
}

export default async function SlugPage({ params }: SlugPageProps) {
    const { slug } = params;

    const slugFromSlugUrl = await getSlugFromSlugUrl(slug);

    const insuranceProduct: InsuranceProduct = await aemHeadlessClient.getInsuranceProduct(slugFromSlugUrl);

    const { _path, title, description, productIcon, features } = insuranceProduct;

    return (
        <Card data-aue-resource={URN + _path + CF_SUFFIX} data-aue-type="reference" data-aue-label={title} data-aue-title={title} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
            <div>{JSON.stringify(insuranceProduct)}</div>
            <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors duration-300">
                    <Image src={AEM_HOST + '/' + productIcon?._path} alt={title} width={120} height={120} />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                {/* <CardDescription className="text-gray-600 mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: description }} /> */}
                <CardDescription className="text-gray-600 mb-4 leading-relaxed" >
                    {description?.html}
                </CardDescription>
                <ul className="space-y-2 mb-6">
                    {features?.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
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
    );
}

async function getSlugFromSlugUrl(slugUrl: string) {
    const slugObj = await generaeSlugObj()();
    if (slugObj && slugObj.length > 0) {
        return slugObj.find((slug) => slug.slugUrl === slugUrl)?.slug;
    }
}
