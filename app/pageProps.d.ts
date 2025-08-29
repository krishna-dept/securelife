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
    _id: string;
    _variation: string;
    title: string;
    productIcon: ProductIcon | null;
    description: Description;
    productfeatures: null;
    features: string[];
}

interface Products {
    title: string;
    description: { html: string };
    insuranceProducts: InsuranceProduct[];
}

interface ProductIcon {
    _path: string;
}

interface Description {
    html?: string;
    plaintext?: string;
}

