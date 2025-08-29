export const URN = "urn:aemconnection:";
export const AEM_HOST = process.env.NEXT_PUBLIC_AEM_HOST || "https://localhost:8443";
export const HOST = getOrigin();
export const CF_SUFFIX = "/jcr:content/data/master";

function getOrigin() {
    if (process.env.NEXT_PUBLIC_URL) {
        return process.env.NEXT_PUBLIC_URL;
    }

    return "https://localhost:8443";
};
