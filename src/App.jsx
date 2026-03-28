import DashboardLayout from "./Component/DashboardLayout";
import DashboardCard from "./Component/DashboardCard";


function App() {
  const dashboardData = [
    { title: "Toortala Manjiwala", value: "1,204", desc: "Active this  month" },
    { title: "Mir Alam Manjiwala", value: "320", desc: "Joined this week" },
    { title: "Bana Manjiwala", value: "87", desc: "Ongoing projects" },
    { title: "Qimat Manjiwala", value: "45", desc: "Finished tasks" },
    { title: "Noor Azam Manjiwala", value: "$3,200", desc: "Last 30 days" },
    { title: "Multan Manjiwala", value: "$1,200", desc: "Monthly spend" },
    { title: "Mangatra Manjiwala", value: "342", desc: "Live users" },
    { title: "Mamat Kala", value: "4.5%", desc: "This month" },
    { title: "Sheikh KALA", value: "32%", desc: "User drop rate" },
    { title: "Ozauki", value: "18", desc: "Support tickets" },
    { title: "Manzar Kala", value: "156", desc: "Completed orders" },
    { title: "Manjiwala Chawk", value: "23", desc: "Awaiting process" },
  ];

  return (
    <DashboardLayout>
      {/* ✅ Many Cards */}
      <div className="grid">
        {dashboardData.map((item, index) => (
          <DashboardCard key={index} title={item.title} value={item.value}>
            {item.desc}
          </DashboardCard>
        ))}
      </div>

      {/* <Charts /> */}
    </DashboardLayout>
  );
}

export default App;
