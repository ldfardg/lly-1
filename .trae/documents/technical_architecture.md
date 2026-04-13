## 1. Architecture Design
```mermaid
graph TD
    A[用户] --> B[前端React应用]
    B --> C[Express后端]
    C --> D[Python执行环境]
    C --> E[内置数据集]
    D --> F[任务验证系统]
    B --> G[本地存储]
```

## 2. Technology Description
- 前端：React@18 + TypeScript + Tailwind CSS + Vite
- 后端：Express@4 + Node.js
- Python执行环境：Python 3.10 + Jupyter Kernel
- 数据处理库：NumPy, Pandas, Matplotlib, Seaborn
- 内置数据集：CSV格式的示例数据
- 本地存储：localStorage用于保存学习进度

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 学习门户首页，显示任务列表和个人仪表盘 |
| /task/:id | 任务详情页，包含任务描述和编码环境 |
| /api/run-code | 执行Python代码的API端点 |
| /api/verify-task | 验证任务完成情况的API端点 |

## 4. API Definitions
### 4.1 运行代码 API
- **URL**: /api/run-code
- **方法**: POST
- **请求体**:
  ```json
  {
    "code": "print('Hello World')",
    "taskId": 1
  }
  ```
- **响应**:
  ```json
  {
    "success": true,
    "output": "Hello World",
    "error": null
  }
  ```

### 4.2 验证任务 API
- **URL**: /api/verify-task
- **方法**: POST
- **请求体**:
  ```json
  {
    "taskId": 1,
    "code": "# 完成的代码",
    "output": "执行结果"
  }
  ```
- **响应**:
  ```json
  {
    "success": true,
    "message": "任务完成！",
    "verified": true
  }
  ```

## 5. Server Architecture Diagram
```mermaid
graph TD
    A[API请求] --> B[Express控制器]
    B --> C[代码执行服务]
    C --> D[Python执行环境]
    D --> E[结果处理]
    E --> F[响应返回]
    B --> G[任务验证服务]
    G --> H[验证逻辑]
    H --> I[反馈生成]
    I --> F
```

## 6. Data Model
### 6.1 任务数据结构
| 字段名 | 类型 | 描述 |
|--------|------|------|
| id | 数字 | 任务ID |
| title | 字符串 | 任务标题 |
| description | 字符串 | 任务描述 |
| difficulty | 字符串 | 难度级别 |
| requirements | 字符串 | 任务要求 |
| exampleCode | 字符串 | 示例代码 |
| expectedOutput | 字符串 | 预期输出 |
| dataset | 字符串 | 关联的数据集 |

### 6.2 学习进度数据结构
| 字段名 | 类型 | 描述 |
|--------|------|------|
| taskId | 数字 | 任务ID |
| completed | 布尔值 | 是否完成 |
| timestamp | 时间戳 | 完成时间 |
| code | 字符串 | 完成的代码 |

### 6.3 内置数据集
- **iris.csv**: 鸢尾花数据集，包含花的特征和种类
- **titanic.csv**: 泰坦尼克号乘客数据集，包含乘客信息和生存情况
- **sales.csv**: 销售数据集，包含销售记录和金额
- **weather.csv**: 天气数据集，包含日期和天气指标
- **students.csv**: 学生数据集，包含学生信息和成绩