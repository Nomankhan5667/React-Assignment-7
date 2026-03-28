const DashboardCard = ({ title, value, children }) => {
  return (
    <div className="card">
      <h4>{title}</h4>
      <h2>{value}</h2>
      <p>{children}</p>
    </div>
  );
};

export default DashboardCard;
