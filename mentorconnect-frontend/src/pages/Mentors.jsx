import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Calendar } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import Button from '../components/Button';

const Mentors = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockMentors = [
      {
        id: 1,
        name: 'Sarah Johnson',
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        skills: ['React', 'Node.js', 'Python', 'AWS'],
        experience: '8 years',
        rating: 4.9,
        reviews: 47,
        availability: 'Available this week',
        image: '/api/placeholder/150/150'
      },
      {
        id: 2,
        name: 'Mike Chen',
        title: 'Product Manager',
        company: 'StartupXYZ',
        skills: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
        experience: '6 years',
        rating: 4.8,
        reviews: 32,
        availability: 'Available next week',
        image: '/api/placeholder/150/150'
      },
      {
        id: 3,
        name: 'Emily Davis',
        title: 'UX Designer',
        company: 'Design Studio',
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
        experience: '5 years',
        rating: 4.7,
        reviews: 28,
        availability: 'Available this month',
        image: '/api/placeholder/150/150'
      },
      {
        id: 4,
        name: 'David Wilson',
        title: 'Data Scientist',
        company: 'DataTech',
        skills: ['Python', 'Machine Learning', 'SQL', 'Tableau'],
        experience: '7 years',
        rating: 4.9,
        reviews: 41,
        availability: 'Available this week',
        image: '/api/placeholder/150/150'
      }
    ];

    setTimeout(() => {
      setMentors(mockMentors);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Find Mentors">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Find Mentors">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor) => (
          <Card key={mentor.id}>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {mentor.name.charAt(0)}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{mentor.name}</h3>
              <p className="text-primary-400 font-medium">{mentor.title}</p>
              <p className="text-gray-400 text-sm">{mentor.company}</p>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-white font-medium">{mentor.rating}</span>
                <span className="text-gray-400 text-sm">({mentor.reviews} reviews)</span>
              </div>
              <p className="text-gray-300 text-sm mb-2">{mentor.experience} experience</p>
              <div className="flex flex-wrap gap-1">
                {mentor.skills.slice(0, 3).map((skill, index) => (
                  <span
                    key={index}
                    className="bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full text-xs"
                  >
                    {skill}
                  </span>
                ))}
                {mentor.skills.length > 3 && (
                  <span className="text-gray-400 text-xs">+{mentor.skills.length - 3} more</span>
                )}
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                {mentor.availability}
              </div>
            </div>

            <div className="flex gap-2">
              <Link to={`/book-session?mentor=${mentor.id}`} className="flex-1">
                <Button size="sm" className="w-full">
                  Book Session
                </Button>
              </Link>
              <Button variant="secondary" size="sm">
                View Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Mentors;