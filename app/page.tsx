import aemHeadlessClient from "../lib/aem-headless-client";
import InsurancePage from "./InsurancePage";

export default async function HomePage() {
    const insuranceLandingPageList = await getSecurePage();

    if(insuranceLandingPageList.notFound) {
        return <div>Not Found</div>;
    }

    return <InsurancePage securePage={insuranceLandingPageList} />;
}

export async function getSecurePage() {
    try {
        const res = await aemHeadlessClient.getSecurePage();
        const insuranceLandingPageList = res?.data?.insuranceLandingPageList;
        if (!insuranceLandingPageList || insuranceLandingPageList.items.length === 0) {
            return { notFound: true };
        }

        return insuranceLandingPageList.items[0];
    } catch (error) {
        console.error("Error fetching AEM data:", error);
        return { notFound: true };
    }
}

