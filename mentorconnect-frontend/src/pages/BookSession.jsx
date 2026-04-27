import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Calendar, Clock, MessageSquare } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import Button from '../components/Button';

const BookSession = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mentorId = searchParams.get('mentor');

  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: '60',
    topic: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock successful booking
      navigate('/dashboard');
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mock mentor data - replace with actual API call
  const mentor = {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    skills: ['React', 'Node.js', 'Python', 'AWS'],
    rating: 4.9,
    hourlyRate: 75
  };

  return (
    <DashboardLayout title="Book Session">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mentor Info */}
          <div className="lg:col-span-1">
            <Card>
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {mentor.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{mentor.name}</h3>
                <p className="text-primary-400 font-medium">{mentor.title}</p>
                <p className="text-gray-400 text-sm">{mentor.company}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Rating</span>
                  <span className="text-white font-medium">{mentor.rating} ⭐</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Hourly Rate</span>
                  <span className="text-white font-medium">${mentor.hourlyRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Experience</span>
                  <span className="text-white font-medium">8 years</span>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-white font-medium mb-2">Skills</h4>
                <div className="flex flex-wrap gap-1">
                  {mentor.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Schedule Your Session</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Calendar className="inline w-4 h-4 mr-2" />
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Clock className="inline w-4 h-4 mr-2" />
                      Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="input-field"
                      required
                    >
                      <option value="">Select time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Duration
                  </label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="30">30 minutes - $37.50</option>
                    <option value="60">1 hour - $75.00</option>
                    <option value="90">1.5 hours - $112.50</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <MessageSquare className="inline w-4 h-4 mr-2" />
                    Topic
                  </label>
                  <input
                    type="text"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., React development, Career advice"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="input-field"
                    rows="4"
                    placeholder="Describe what you'd like to discuss in this session..."
                    required
                  />
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">Total Cost</span>
                    <span className="text-2xl font-bold text-primary-400">
                      ${((parseInt(formData.duration) / 60) * mentor.hourlyRate).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate('/mentors')}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default BookSession;