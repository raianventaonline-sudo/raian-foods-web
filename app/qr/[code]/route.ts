import { NextResponse, type NextRequest } from "next/server";
import { qrLinks } from "@/data/qr-links";

export const dynamic = "force-dynamic";

// Keep printed codes and historical aliases mapped through the same product paths.
const shopifyProducts: Record<string, string> = {
  "/productos/gelatina-neutra-bovina": "/products/gelatina-bovina-260-bloom?variant=56152267751762",
  "/productos/gelatina-neutra-porcina": "/products/gelatina-neutra-260-bloom?variant=56152267817298",
  "/productos/cacao-en-polvo-alcalino": "/products/cacao-puro-en-polvo-1-kg?variant=56152267686226",
  "/productos/cacao-en-polvo-alcalino-10-12": "/products/cacao-puro-en-polvo-1-kg?variant=56152267653458",
  "/productos/cacao-natural-10-12": "/products/cacao-puro-en-polvo-1-kg?variant=56152267620690",
  "/productos/chocolate-a-la-taza": "/products/chocolate-a-la-taza-en-polvo?variant=56152267718994",
  "/productos/cobertura-blanca": "/products/cobertura-de-chocolate-en-gotas-1-kg?variant=56152267522386",
  "/productos/cobertura-negro-70": "/products/cobertura-de-chocolate-en-gotas-1-kg?variant=56152267456850",
  "/productos/cobertura-negro-53": "/products/cobertura-de-chocolate-en-gotas-1-kg?variant=56152267489618",
  "/productos/cobertura-con-leche-34": "/products/cobertura-de-chocolate-en-gotas-1-kg?variant=56152267555154",
  "/productos/levadura-instantanea": "/products/levadura-seca-instantanea?variant=56152268112210",
  "/productos/azucar-perlado": "/products/azucar-perlado?variant=56152268144978",
  "/productos/flor-de-hibisco": "/products/flor-de-jamaica-con-infusor?variant=56152268046674",
  "/productos/xilitol": "/products/xilitol-de-abedul?variant=56152268210514",
  "/productos/eritritol": "/products/eritritol?variant=56152268177746",
  "/productos/goma-xantana": "/products/goma-xantana?variant=56152267948370",
  "/productos/msm": "/products/msm-en-polvo?variant=56152268407122",
  "/productos/creatina-monohidrato": "/products/creatina-monohidrato?variant=56152268374354",
  "/productos/acido-ascorbico": "/products/acido-ascorbico?variant=56152268243282",
  "/productos/glicina": "/products/glicina-en-polvo?variant=56152268308818"
};

type QrRedirectRouteProps = {
  params: {
    code: string;
  };
};

export function GET(request: NextRequest, { params }: QrRedirectRouteProps) {
  const qrLink = Object.prototype.hasOwnProperty.call(qrLinks, params.code)
    ? qrLinks[params.code]
    : undefined;

  if (!qrLink) {
    return NextResponse.redirect(new URL("/productos", request.url), {
      status: 307,
      headers: {
        "Cache-Control": "no-store"
      }
    });
  }

  const shopifyPath = shopifyProducts[qrLink.targetPath];
  const target = shopifyPath
    ? new URL(shopifyPath, "https://raianfoods.com")
    : new URL(qrLink.targetPath, request.url);
  target.searchParams.set("ref", "qr");

  return NextResponse.redirect(target, {
    status: 307,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}

