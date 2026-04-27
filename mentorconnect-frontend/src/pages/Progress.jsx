import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Target, TrendingUp } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/Card';
import Button from '../components/Button';

const Progress = () => {
  const [progress, setProgress] = useState({
    overall: 78,
    completedTasks: 15,
    totalTasks: 20,
    skills: [
      { name: 'React', progress: 85, level: 'Advanced' },
      { name: 'Node.js', progress: 70, level: 'Intermediate' },
      { name: 'Python', progress: 60, level: 'Intermediate' },
      { name: 'AWS', progress: 45, level: 'Beginner' }
    ]
  });

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete React portfolio project', completed: true, category: 'Development' },
    { id: 2, title: 'Learn Node.js authentication', completed: true, category: 'Backend' },
    { id: 3, title: 'Deploy app to AWS', completed: false, category: 'DevOps' },
    { id: 4, title: 'Practice coding interviews', completed: false, category: 'Career' },
    { id: 5, title: 'Build REST API', completed: true, category: 'Backend' },
    { id: 6, title: 'Learn database design', completed: false, category: 'Database' }
  ]);

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Advanced': return 'text-green-400';
      case 'Intermediate': return 'text-yellow-400';
      default: return 'text-red-400';
    }
  };

  return (
    <DashboardLayout title="My Progress">
      <div className="space-y-8">
        {/* Overall Progress */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Overall Progress</h3>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-400" />
              <span className="text-primary-400 font-medium">{progress.overall}%</span>
            </div>
          </div>

          <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
            <div
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress.overall}%` }}
            ></div>
          </div>

          <div className="flex justify-between text-sm text-gray-400">
            <span>{progress.completedTasks} of {progress.totalTasks} tasks completed</span>
            <span>{Math.round((progress.completedTasks / progress.totalTasks) * 100)}% done</span>
          </div>
        </Card>

        {/* Skills Progress */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {progress.skills.map((skill, index) => (
            <Card key={index}>
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-bold text-white">{skill.name}</h4>
                <span className={`text-sm font-medium ${getLevelColor(skill.level)}`}>
                  {skill.level}
                </span>
              </div>

              <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(skill.progress)}`}
                  style={{ width: `${skill.progress}%` }}
                ></div>
              </div>

              <div className="text-right text-sm text-gray-400">
                {skill.progress}%
              </div>
            </Card>
          ))}
        </div>

        {/* Task List */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Current Tasks</h3>
            <Button size="sm">Add Task</Button>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0"
                >
                  {task.completed ? (
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </button>

                <div className="flex-1">
                  <p className={`font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                    {task.title}
                  </p>
                  <span className="text-xs bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full">
                    {task.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Achievements */}
        <Card>
          <h3 className="text-xl font-bold text-white mb-6">Recent Achievements</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-medium">First Session Completed</h4>
                <p className="text-gray-400 text-sm">Completed your first mentorship session</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-white font-medium">Task Master</h4>
                <p className="text-gray-400 text-sm">Completed 10 learning tasks</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Progress;