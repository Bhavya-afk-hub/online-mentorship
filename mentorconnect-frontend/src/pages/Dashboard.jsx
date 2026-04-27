import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, TrendingUp, Award } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import Button from '../components/Button';

const Dashboard = () => {
  const stats = [
    {
      icon: Calendar,
      title: 'Total Sessions',
      value: '12',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Active Mentors',
      value: '3',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: TrendingUp,
      title: 'Progress',
      value: '78%',
      color: 'from-primary-500 to-secondary-500'
    },
    {
      icon: Award,
      title: 'Achievements',
      value: '5',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const recentSessions = [
    { mentor: 'Sarah Johnson', date: '2024-01-15', time: '14:00', status: 'completed' },
    { mentor: 'Mike Chen', date: '2024-01-18', time: '10:00', status: 'scheduled' },
    { mentor: 'Emily Davis', date: '2024-01-20', time: '16:00', status: 'scheduled' }
  ];

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="text-center">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-gray-300 text-sm">{stat.title}</p>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/mentors">
              <Button className="w-full">
                Find New Mentor
              </Button>
            </Link>
            <Link to="/book-session">
              <Button variant="secondary" className="w-full">
                Book Session
              </Button>
            </Link>
            <Link to="/progress">
              <Button variant="outline" className="w-full">
                View Progress
              </Button>
            </Link>
          </div>
        </Card>

        {/* Recent Sessions */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Recent Sessions</h3>
            <Link to="/sessions">
              <Button variant="secondary" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {recentSessions.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">{session.mentor}</p>
                  <p className="text-gray-400 text-sm">{session.date} at {session.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  session.status === 'completed'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {session.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Goals */}
        <Card>
          <h3 className="text-xl font-bold text-white mb-4">Upcoming Goals</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input type="checkbox" className="rounded border-gray-600" />
              <span className="text-gray-300">Complete React project</span>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" className="rounded border-gray-600" />
              <span className="text-gray-300">Prepare for technical interview</span>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" className="rounded border-gray-600" defaultChecked />
              <span className="text-gray-300 line-through">Set up development environment</span>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;