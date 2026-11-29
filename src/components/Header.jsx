
import React from "react";
import {
  Bell,
  CircleHelp,
  LayoutDashboard,
  RotateCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";

export default function Header({ onReset }) {
  return (
    <header className="bs-topbar">
      <div className="bs-topbar-left">
        <div className="bs-mobile-brand">
          <div className="bs-brand-mark">
            <Wallet size={19} />
          </div>
          <span>Bill<span>Sathi</span></span>
        </div>

        <div className="bs-page-heading">
          <div className="bs-breadcrumb">
            <LayoutDashboard size={14} />
            <span>Workspace</span>
            <span className="bs-breadcrumb-separator">/</span>
            <strong>Dashboard</strong>
          </div>
          <h1>Electricity dashboard</h1>
          <p>Manage your electricity bills with ease.</p>
        </div>
      </div>

      <div className="bs-topbar-actions">
        <div className="bs-demo-indicator">
          <span className="bs-demo-indicator-dot" />
          Demo environment
        </div>

        <button
          type="button"
          className="bs-icon-button"
          title="Help"
          aria-label="Help"
          onClick={() => {
            window.dispatchEvent(new CustomEvent("billsathi:help"));
          }}
        >
          <CircleHelp size={19} />
        </button>

        <button
          type="button"
          className="bs-icon-button"
          title="Reset demo"
          aria-label="Reset demo data"
          onClick={onReset}
        >
          <RotateCcw size={18} />
        </button>

        <div className="bs-profile-chip" title="Demo user">
          <div className="bs-profile-avatar">U</div>
          <div className="bs-profile-info">
            <strong>Demo User</strong>
            <span>
              <ShieldCheck size={12} />
              Sample account
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
