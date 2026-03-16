export const metadata = {
  title: "JournalBase — Research Journal Database",
  description: "Search and manage academic research journals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
