import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import tasks from '../data/tasks';

export default function Home() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState<any>({});
  const [completedTasks, setCompletedTasks] = useState(0);

  useEffect(() => {
    const savedProgress = JSON.parse(localStorage.getItem('taskProgress') || '{}');
    setProgress(savedProgress);
    const completed = Object.values(savedProgress).filter((item: any) => item.completed).length;
    setCompletedTasks(completed);
  }, []);

  const handleTaskClick = (taskId: number) => {
    navigate(`/task/${taskId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">数据分析实训平台</h1>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
          完成进度: {completedTasks}/{tasks.length}
        </div>
      </div>

      {/* 个人仪表盘 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-2">学习进度</h2>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-blue-600 h-4 rounded-full" 
              style={{ width: `${(completedTasks / tasks.length) * 100}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            已完成 {completedTasks} 个任务，共 {tasks.length} 个
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-2">技能掌握</h2>
          <p className="text-sm text-gray-600">
            数据处理: {Math.round((completedTasks / tasks.length) * 100)}%
          </p>
          <p className="text-sm text-gray-600">
            可视化: {Math.round((completedTasks / tasks.length) * 100)}%
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold mb-2">学习统计</h2>
          <p className="text-sm text-gray-600">
            总学习时长: 0 小时
          </p>
          <p className="text-sm text-gray-600">
            最近学习: 无
          </p>
        </div>
      </div>

      {/* 任务列表 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">任务列表</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task.id)}
              className={`p-4 rounded-lg cursor-pointer transition-all ${progress[task.id]?.completed ? 'bg-green-50 border border-green-200' : 'bg-white border border-gray-200 hover:shadow-md'}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-800">{task.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    task.difficulty === '简单' ? 'bg-green-100 text-green-800' :
                    task.difficulty === '中等' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {task.difficulty}
                  </span>
                  {progress[task.id]?.completed && (
                    <span className="text-green-500 text-sm mt-1">✓ 已完成</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}