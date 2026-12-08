import AdminNav from "./AdminNav";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <header className="admin-layout-header">
        <div className="admin-layout-brand">
          <div className="admin-layout-logo">
            CASH
          </div>

          <div>
            <span>ADMINISTRATION</span>
            <strong>Cash Empowerment</strong>
          </div>
        </div>

        <div className="admin-layout-label">
          ADMIN PANEL
        </div>
      </header>

      <div className="admin-layout-body">
        <AdminNav />

        <main className="admin-layout-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;