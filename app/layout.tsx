// import Hagg from "./Hagg";
// export default function Home() {
//   return (
//   <div>
//     <Header title="Welocome"/>
//     <Hagg name="Artem" dela="horoso"/>
//   </div>
//   );
// }
//---------------------------------------------------------------------------1
import "./globals.css"
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}