import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
export function Page({children}:{children:ReactNode}) {
 return <><Header/><main>{children}</main><Footer/></>;
}
