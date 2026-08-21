import "server-only";

export interface SSLCommerzConfig {
  storeId: string;
  storePassword: string;
  sandbox: boolean;
  baseUrl: string;
}

export function sslcommerzConfig(): SSLCommerzConfig {
  const storeId = process.env.SSLCOMMERZ_STORE_ID;
  const storePassword = process.env.SSLCOMMERZ_STORE_PASSWORD;
  if (!storeId || !storePassword) {
    throw new Error("SSLCOMMERZ credentials are not configured in environment variables.");
  }
  const sandbox = process.env.SSLCOMMERZ_IS_SANDBOX !== "false";
  return {
    storeId,
    storePassword,
    sandbox,
    baseUrl: sandbox
      ? "https://sandbox.sslcommerz.com"
      : "https://securepay.sslcommerz.com",
  };
}

export interface InitiatePaymentParams {
  donationReference: string;
  amount: number;
  currency?: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  appBaseUrl: string;
  campaignTitle?: string;
}

export interface SSLCommerzInitResponse {
  status: "SUCCESS" | "FAILED";
  failedreason?: string;
  sessionkey?: string;
  GatewayPageURL?: string;
  redirectGatewayURL?: string;
}

export async function initiateSSLCommerzPayment(
  params: InitiatePaymentParams
): Promise<SSLCommerzInitResponse> {
  const config = sslcommerzConfig();
  const initUrl = `${config.baseUrl}/gwprocess/v4/api.php`;

  const postData = new URLSearchParams({
    store_id: config.storeId,
    store_passwd: config.storePassword,
    total_amount: params.amount.toFixed(2),
    currency: params.currency || "BDT",
    tran_id: params.donationReference,
    success_url: `${params.appBaseUrl}/api/payments/sslcommerz/callback?action=success`,
    fail_url: `${params.appBaseUrl}/api/payments/sslcommerz/callback?action=fail`,
    cancel_url: `${params.appBaseUrl}/api/payments/sslcommerz/callback?action=cancel`,
    ipn_url: `${params.appBaseUrl}/api/payments/sslcommerz/callback?action=ipn`,
    cus_name: params.donorName || "Supporter",
    cus_email: params.donorEmail || "supporter@suridbangladesh.com",
    cus_add1: "Dhaka, Bangladesh",
    cus_city: "Dhaka",
    cus_country: "Bangladesh",
    cus_phone: params.donorPhone || "01700000000",
    shipping_method: "NO",
    product_name: params.campaignTitle || "SURID Bangladesh Donation",
    product_category: "Donation",
    product_profile: "non-physical-goods",
  });

  const res = await fetch(initUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: postData.toString(),
  });

  if (!res.ok) {
    throw new Error(`SSLCommerz initialization HTTP error: ${res.status}`);
  }

  const json = (await res.json()) as SSLCommerzInitResponse;
  return json;
}

export interface SSLCommerzValidationResponse {
  status: string;
  tran_date?: string;
  tran_id?: string;
  val_id?: string;
  amount?: string;
  store_amount?: string;
  currency?: string;
  bank_tran_id?: string;
  card_type?: string;
  card_no?: string;
  card_issuer?: string;
  card_brand?: string;
  card_issuer_country?: string;
  card_issuer_country_code?: string;
  currency_type?: string;
  currency_amount?: string;
  risk_level?: string;
  risk_title?: string;
  error?: string;
}

export async function validateSSLCommerzPayment(
  valId: string
): Promise<SSLCommerzValidationResponse> {
  const config = sslcommerzConfig();
  const validationUrl = `${config.baseUrl}/validator/api/validationserverAPI.php?val_id=${encodeURIComponent(
    valId
  )}&store_id=${encodeURIComponent(config.storeId)}&store_passwd=${encodeURIComponent(
    config.storePassword
  )}&format=json`;

  const res = await fetch(validationUrl, {
    method: "GET",
  });

  if (!res.ok) {
    throw new Error(`SSLCommerz server validation HTTP error: ${res.status}`);
  }

  const json = (await res.json()) as SSLCommerzValidationResponse;
  return json;
}
