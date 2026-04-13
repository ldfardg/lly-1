import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import tasks from '../data/tasks';

const TaskDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [task, setTask] = useState<any>(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const taskData = tasks.find(t => t.id === parseInt(id || '1'));
    if (taskData) {
      setTask(taskData);
      setCode(taskData.exampleCode);
    }
  }, [id]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('');
    setError('');
    
    try {
      const response = await fetch('/api/run-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code, taskId: parseInt(id || '1') }),
      });
      
      const result = await response.json();
      if (result.success) {
        setOutput(result.output);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Error executing code');
    } finally {
      setIsRunning(false);
    }
  };

  const handleVerifyTask = async () => {
    try {
      const response = await fetch('/api/verify-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ taskId: parseInt(id || '1'), code, output }),
      });
      
      const result = await response.json();
      if (result.verified) {
        alert('任务完成！');
        // 保存任务完成状态到localStorage
        const progress = JSON.parse(localStorage.getItem('taskProgress') || '{}');
        progress[id] = { completed: true, timestamp: new Date().toISOString(), code };
        localStorage.setItem('taskProgress', JSON.stringify(progress));
      } else {
        alert('任务未完成，请再试一次！');
      }
    } catch (err) {
      alert('验证失败，请稍后再试');
    }
  };

  if (!task) {
    return <div className="flex items-center justify-center min-h-screen">加载中...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mr-4"
        >
          返回任务列表
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{task.title}</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 任务描述 */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                task.difficulty === '简单' ? 'bg-green-100 text-green-800' :
                task.difficulty === '中等' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {task.difficulty}
              </span>
            </div>
            <h2 className="text-lg font-semibold mb-2">任务描述</h2>
            <p className="text-gray-600 mb-4">{task.description}</p>
            
            <h2 className="text-lg font-semibold mb-2">任务要求</h2>
            <p className="text-gray-600 mb-4">{task.requirements}</p>
            
            <h2 className="text-lg font-semibold mb-2">预期输出</h2>
            <pre className="bg-gray-100 p-3 rounded-md text-sm">{task.expectedOutput}</pre>
          </div>
        </div>
        
        {/* 编码环境 */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Python 编辑器</h2>
              <div className="flex space-x-2">
                <button 
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {isRunning ? '执行中...' : '运行代码'}
                </button>
                <button 
                  onClick={handleVerifyTask}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  验证任务
                </button>
              </div>
            </div>
            
            <Editor
              height="400px"
              language="python"
              theme="vs-light"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
              }}
            />
            
            <div className="mt-6">
              <h3 className="text-md font-semibold mb-2">执行结果</h3>
              <div className="bg-gray-100 rounded-md p-4 min-h-[200px]">
                {error ? (
                  <pre className="text-red-600">{error}</pre>
                ) : (
                  <pre className="text-gray-800">{output || '运行代码查看结果'}</pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;