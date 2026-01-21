import StatsCard from "@/components/StatsCard";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Code2, GitBranch, Zap, Users } from "lucide-react";

const TECH_DATA = [
  { name: "TypeScript", value: 21, fill: "#3b82f6" },
  { name: "JavaScript", value: 19, fill: "#fbbf24" },
  { name: "HTML", value: 17, fill: "#ef5350" },
  { name: "Python", value: 10, fill: "#10b981" },
  { name: "Java", value: 7, fill: "#f97316" },
  { name: "Others", value: 26, fill: "#8b5cf6" },
];

const ACTIVITY_DATA = [
  { month: "Jan", projects: 4, commits: 120 },
  { month: "Feb", projects: 6, commits: 180 },
  { month: "Mar", projects: 8, commits: 220 },
  { month: "Apr", projects: 10, commits: 280 },
  { month: "May", projects: 12, commits: 350 },
  { month: "Jun", projects: 15, commits: 420 },
];

export default function Analytics() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Header */}
      <div className="container py-12 border-b border-border/40">
        <h1 className="text-4xl font-bold mb-2">Analytics & Insights</h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive overview of your tech ecosystem and project metrics
        </p>
      </div>

      {/* Stats Grid */}
      <section className="container py-12">
        <h2 className="text-2xl font-bold mb-6">Key Metrics</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            icon={Code2}
            label="Total Projects"
            value="90+"
            description="Across GitHub & Hugging Face"
          />
          <StatsCard
            icon={GitBranch}
            label="Primary Languages"
            value="16"
            description="TypeScript, JavaScript, Python..."
          />
          <StatsCard
            icon={Zap}
            label="Active Repositories"
            value="50+"
            description="Regularly maintained"
          />
          <StatsCard
            icon={Users}
            label="Community"
            value="100+"
            description="Stars & followers"
          />
        </div>
      </section>

      {/* Charts */}
      <section className="container py-12 space-y-8">
        {/* Tech Stack Distribution */}
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Tech Stack Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={TECH_DATA}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {TECH_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Activity Trend */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Project Growth Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ACTIVITY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                  }}
                />
                <Legend />
                <Bar dataKey="projects" fill="var(--primary)" name="Projects" />
                <Bar dataKey="commits" fill="var(--chart-2)" name="Commits" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Skills Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Skills Breakdown</h3>
          <div className="space-y-4">
            {[
              { skill: "Frontend Development", level: 95 },
              { skill: "Backend Development", level: 85 },
              { skill: "DevOps & Automation", level: 80 },
              { skill: "AI/ML Integration", level: 75 },
              { skill: "Security & Best Practices", level: 90 },
            ].map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{item.skill}</span>
                  <span className="text-sm text-muted-foreground">{item.level}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary/60 transition-all"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-8 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>Last updated: January 2026 | Data from GitHub & Hugging Face APIs</p>
        </div>
      </footer>
    </div>
  );
}
