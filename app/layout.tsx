import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Sidebar from "./components/Menu/Sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="flex flex-row">
          <div className="mr-4">
            {/* TODO: 這邊可以放Sider組件 */}
            <Sidebar/>
            {/* <ul>
              <li>
                <Link href="/about">about</Link>
              </li>
              <li>
                <Link href="/setting">setting</Link>
              </li>
              <li>
                <Link href="/styling">styling</Link>
              </li>
              <li>
                <Link href="/sports">sports</Link>
              </li>
            </ul> */}
          </div>
          <div className="mr-4">{children}</div>
          <div>這邊放手機跟pc模式的demo</div>
        </div>
      </body>
    </html>
  );
}
