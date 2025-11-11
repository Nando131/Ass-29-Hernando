export const metadata = {
  title: "Student App",
  description: "Student detail with dynamic routing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
