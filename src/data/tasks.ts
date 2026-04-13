export default [
  {
    id: 1,
    title: "NumPy数组基础操作",
    description: "创建和操作NumPy数组，学习基本的数组运算",
    difficulty: "简单",
    requirements: "使用NumPy创建数组，执行基本的数学运算",
    exampleCode: "import numpy as np\n\na = np.array([1, 2, 3, 4, 5])\nprint('一维数组:', a)",
    expectedOutput: "一维数组: [1 2 3 4 5]",
    dataset: null
  },
  {
    id: 2,
    title: "NumPy数组索引和切片",
    description: "学习如何索引和切片NumPy数组",
    difficulty: "简单",
    requirements: "使用索引和切片操作NumPy数组",
    exampleCode: "import numpy as np\n\na = np.array([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])\nprint('原始数组:\n', a)",
    expectedOutput: "原始数组:\n [[ 1  2  3  4]\n [ 5  6  7  8]\n [ 9 10 11 12]]",
    dataset: null
  },
  {
    id: 3,
    title: "Pandas数据读取与基本操作",
    description: "使用Pandas读取数据集并进行基本操作",
    difficulty: "简单",
    requirements: "读取CSV文件，查看数据基本信息",
    exampleCode: "import pandas as pd\n\ndf = pd.read_csv('data/iris.csv')\nprint('前5行:\n', df.head())",
    expectedOutput: "前5行显示iris数据集的前5条记录",
    dataset: "iris.csv"
  }
]