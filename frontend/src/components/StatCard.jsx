function StatCard({ title, value, status, icon: Icon }) {
  return (
    <div className="stat-card">

      <div className="stat-top">

        <div className="stat-icon">
          <Icon size={21} />
        </div>

        <span className="stat-live">
          LIVE
        </span>

      </div>

      <h3>{value}</h3>

      <p>{title}</p>

      <span className="stat-status">
        {status}
      </span>

    </div>
  );
}

export default StatCard;