// Source: https://readylink.in/tarrifplans
// The tariff and general terms differ on some post-FUP speeds.
// Use tariffPostFupMbps as source metadata only.
// A null dataGB value means residential data subject to fair usage.
// OTT examples are a selection. Check the source when updating plans.

export type PlanCategory = "internet" | "phone" | "entertainment" | "all_in_one" | "sme";

export type Plan = {
  id: string;
  name: string;
  category: PlanCategory;
  downloadMbps: number;
  rentalINR: number;
  validityDays: number;
  dataGB: number | null;
  unlimitedWithFup: boolean;
  tariffPostFupMbps: number;
  telephoneIncluded: boolean;
  ottIncluded: boolean;
  liveChannels: string | null;
  ottExamples: readonly string[];
};

export type ReadylinkCatalog = {
  provider: string;
  providerUrl: string;
  tariffUrl: string;
  termsUrl: string;
  checkedOn: string;
  currency: "INR";
  billing: "Prepaid";
  taxesIncluded: boolean;
  registrationChargeApplies: boolean;
  annualOnRequest: boolean;
  categories: readonly { id: PlanCategory; label: string }[];
  plans: readonly Plan[];
};

export const readylinkCatalog: ReadylinkCatalog = {
  "provider": "Readylink Internet Services Limited",
  "providerUrl": "https://readylink.in/",
  "tariffUrl": "https://readylink.in/tarrifplans",
  "termsUrl": "https://readylink.in/termsofuse",
  "checkedOn": "2026-12-30",
  "currency": "INR",
  "billing": "Prepaid",
  "taxesIncluded": false,
  "registrationChargeApplies": true,
  "annualOnRequest": true,
  "categories": [
    {
      "id": "internet",
      "label": "Home Internet"
    },
    {
      "id": "phone",
      "label": "Internet + Phone"
    },
    {
      "id": "entertainment",
      "label": "Entertainment"
    },
    {
      "id": "all_in_one",
      "label": "All in One"
    },
    {
      "id": "sme",
      "label": "Business (SME)"
    }
  ],
  "plans": [
    {
      "id": "rl-499",
      "name": "RL 499",
      "category": "internet",
      "downloadMbps": 50,
      "rentalINR": 499,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-649",
      "name": "RL 649",
      "category": "internet",
      "downloadMbps": 100,
      "rentalINR": 649,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-799",
      "name": "RL 799",
      "category": "internet",
      "downloadMbps": 150,
      "rentalINR": 799,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-999",
      "name": "RL 999",
      "category": "internet",
      "downloadMbps": 200,
      "rentalINR": 999,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-599-t",
      "name": "RL 599 T",
      "category": "phone",
      "downloadMbps": 60,
      "rentalINR": 599,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-899-t",
      "name": "RL 899 T",
      "category": "phone",
      "downloadMbps": 170,
      "rentalINR": 899,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-1099-t",
      "name": "RL 1099 T",
      "category": "phone",
      "downloadMbps": 250,
      "rentalINR": 1099,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-1299-t",
      "name": "RL 1299 T",
      "category": "phone",
      "downloadMbps": 300,
      "rentalINR": 1299,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "star-plan",
      "name": "STAR Plan",
      "category": "entertainment",
      "downloadMbps": 50,
      "rentalINR": 699,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "super-star-plan",
      "name": "Super Star Plan",
      "category": "entertainment",
      "downloadMbps": 100,
      "rentalINR": 899,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "supreme-star-plan",
      "name": "Supreme Star Plan",
      "category": "entertainment",
      "downloadMbps": 150,
      "rentalINR": 999,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": false,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "supreme-star-plus-plan",
      "name": "Supreme Star+ Plan",
      "category": "entertainment",
      "downloadMbps": 200,
      "rentalINR": 1099,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 10,
      "telephoneIncluded": false,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "mega-supreme-star-plan",
      "name": "Mega Supreme Star Plan",
      "category": "entertainment",
      "downloadMbps": 300,
      "rentalINR": 1499,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 10,
      "telephoneIncluded": false,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "all-in-one-lite",
      "name": "All In One Lite",
      "category": "all_in_one",
      "downloadMbps": 60,
      "rentalINR": 699,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": true,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "Hotstar",
        "Playflix",
        "FanCode"
      ]
    },
    {
      "id": "all-in-one-pro",
      "name": "All In One Pro",
      "category": "all_in_one",
      "downloadMbps": 80,
      "rentalINR": 809,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 1,
      "telephoneIncluded": true,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "all-in-one-premium",
      "name": "All In One Premium",
      "category": "all_in_one",
      "downloadMbps": 110,
      "rentalINR": 999,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "Hotstar",
        "ZEE5",
        "Sun NXT"
      ]
    },
    {
      "id": "all-in-one-ultra",
      "name": "All In One Ultra",
      "category": "all_in_one",
      "downloadMbps": 170,
      "rentalINR": 1099,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "Hotstar",
        "Sun NXT",
        "FanCode"
      ]
    },
    {
      "id": "all-in-one-max",
      "name": "All In One Max",
      "category": "all_in_one",
      "downloadMbps": 250,
      "rentalINR": 1399,
      "validityDays": 30,
      "dataGB": null,
      "unlimitedWithFup": true,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": true,
      "liveChannels": "300+",
      "ottExamples": [
        "ZEE5",
        "Sun NXT",
        "SonyLIV"
      ]
    },
    {
      "id": "rl-sme-799",
      "name": "RL SME 799",
      "category": "sme",
      "downloadMbps": 100,
      "rentalINR": 799,
      "validityDays": 30,
      "dataGB": 3300,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-899-t",
      "name": "RL SME 899 T",
      "category": "sme",
      "downloadMbps": 125,
      "rentalINR": 899,
      "validityDays": 30,
      "dataGB": 2000,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-999",
      "name": "RL SME 999",
      "category": "sme",
      "downloadMbps": 200,
      "rentalINR": 999,
      "validityDays": 30,
      "dataGB": 3300,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": false,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-1099-t",
      "name": "RL SME 1099 T",
      "category": "sme",
      "downloadMbps": 225,
      "rentalINR": 1099,
      "validityDays": 30,
      "dataGB": 3300,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-1599-t",
      "name": "RL SME 1599 T",
      "category": "sme",
      "downloadMbps": 300,
      "rentalINR": 1599,
      "validityDays": 30,
      "dataGB": 3300,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-1999-t",
      "name": "RL SME 1999 T",
      "category": "sme",
      "downloadMbps": 300,
      "rentalINR": 1999,
      "validityDays": 30,
      "dataGB": 4000,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-2999-t",
      "name": "RL SME 2999 T",
      "category": "sme",
      "downloadMbps": 300,
      "rentalINR": 2999,
      "validityDays": 30,
      "dataGB": 6000,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    },
    {
      "id": "rl-sme-3999-t",
      "name": "RL SME 3999 T",
      "category": "sme",
      "downloadMbps": 300,
      "rentalINR": 3999,
      "validityDays": 30,
      "dataGB": 8000,
      "unlimitedWithFup": false,
      "tariffPostFupMbps": 2,
      "telephoneIncluded": true,
      "ottIncluded": false,
      "liveChannels": null,
      "ottExamples": []
    }
  ]
};
