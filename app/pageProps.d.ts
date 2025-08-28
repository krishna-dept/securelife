export interface SecurePage {
    _path: string;
    _id: string;
    _variation: string;
    title: string;
    description: Description;
    uiConfig: null | any;
    products: Products;
}

interface InsuranceProduct {
    _path: string;
    title: string;
    productIcon: { _path: string };
    description: Description;
    productfeatures: null | any; // You can replace `any` with a more specific type if needed
}

interface Products {
    title: string;
    description: { html: string };
    insuranceProducts: InsuranceProduct[];
}

interface Description {
    html?: string;
    plainText?: string;
}
