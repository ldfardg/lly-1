import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import { PythonShell } from 'python-shell'

const router = express.Router()

/**
 * 运行Python代码
 */
router.post('/run-code', async (req: Request, res: Response, next: NextFunction) => {
  const { code, taskId } = req.body

  if (!code) {
    return res.status(400).json({
      success: false,
      error: 'Code is required',
    })
  }

  try {
    // 配置PythonShell
    const options = {
      mode: 'text',
      pythonPath: 'python3',
      pythonOptions: ['-u'], // 实时输出
      scriptPath: process.cwd(),
      args: [],
    }

    // 执行Python代码
    let output = ''
    let error = ''

    await new Promise<void>((resolve, reject) => {
      const pyshell = new PythonShell('temp_code.py', options)

      // 写入代码到临时文件
      const fs = require('fs')
      fs.writeFileSync('temp_code.py', code)

      // 收集输出
      pyshell.on('message', (message) => {
        output += message + '\n'
      })

      // 收集错误
      pyshell.on('error', (err) => {
        error += err.message + '\n'
      })

      // 完成执行
      pyshell.end((err) => {
        if (err) {
          error += err.message + '\n'
        }
        // 清理临时文件
        try {
          fs.unlinkSync('temp_code.py')
        } catch (e) {
          console.error('Error deleting temp file:', e)
        }
        resolve()
      })
    })

    res.status(200).json({
      success: true,
      output: output || 'No output',
      error: error || null,
    })
  } catch (err) {
    console.error('Error running code:', err)
    res.status(500).json({
      success: false,
      error: 'Failed to run code',
    })
  }
})

/**
 * 验证任务
 */
router.post('/verify-task', (req: Request, res: Response, next: NextFunction) => {
  const { taskId, code, output } = req.body

  if (!taskId || !code) {
    return res.status(400).json({
      success: false,
      error: 'Task ID and code are required',
    })
  }

  try {
    // 简单的任务验证逻辑
    // 实际项目中可以根据具体任务要求进行更复杂的验证
    let verified = false
    let message = ''

    // 根据任务ID进行不同的验证
    switch (taskId) {
      case 1: // NumPy数组基础操作
        verified = code.includes('import numpy as np') && output.includes('一维数组')
        message = verified ? '任务完成！' : '请检查代码是否正确导入NumPy并创建数组'
        break
      case 2: // NumPy数组索引和切片
        verified = code.includes('import numpy as np') && output.includes('索引[0, 0]')
        message = verified ? '任务完成！' : '请检查代码是否正确进行数组索引和切片'
        break
      case 3: // Pandas数据读取与基本操作
        verified = code.includes('import pandas as pd') && output.includes('前5行')
        message = verified ? '任务完成！' : '请检查代码是否正确读取数据集并查看基本信息'
        break
      case 4: // 缺失值检测与处理
        verified = code.includes('isnull()') && output.includes('缺失值检测')
        message = verified ? '任务完成！' : '请检查代码是否正确检测和处理缺失值'
        break
      case 5: // 异常值检测与处理
        verified = code.includes('quantile') && output.includes('异常值')
        message = verified ? '任务完成！' : '请检查代码是否正确检测和处理异常值'
        break
      case 6: // 描述性统计分析
        verified = code.includes('describe()') && output.includes('基本统计信息')
        message = verified ? '任务完成！' : '请检查代码是否正确计算描述性统计指标'
        break
      case 7: // 数据分组与聚合
        verified = code.includes('groupby') && output.includes('按产品销售总额')
        message = verified ? '任务完成！' : '请检查代码是否正确进行数据分组和聚合'
        break
      case 8: // 数据合并与连接
        verified = code.includes('merge') && output.includes('内连接结果')
        message = verified ? '任务完成！' : '请检查代码是否正确合并和连接数据集'
        break
      case 9: // 数据可视化 - 折线图
        verified = code.includes('matplotlib.pyplot') && code.includes('plot(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建折线图'
        break
      case 10: // 数据可视化 - 柱状图
        verified = code.includes('matplotlib.pyplot') && code.includes('bar(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建柱状图'
        break
      case 11: // 数据可视化 - 散点图
        verified = code.includes('matplotlib.pyplot') && code.includes('scatter(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建散点图'
        break
      case 12: // 数据可视化 - 直方图
        verified = code.includes('matplotlib.pyplot') && code.includes('hist(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建直方图'
        break
      case 13: // 数据可视化 - 箱线图
        verified = code.includes('matplotlib.pyplot') && code.includes('boxplot(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建箱线图'
        break
      case 14: // 数据可视化 - 饼图
        verified = code.includes('matplotlib.pyplot') && code.includes('pie(')
        message = verified ? '任务完成！' : '请检查代码是否正确创建饼图'
        break
      case 15: // 综合数据可视化
        verified = code.includes('seaborn') && output.includes('前5行')
        message = verified ? '任务完成！' : '请检查代码是否正确使用Seaborn创建可视化图表'
        break
      default:
        verified = false
        message = '任务ID无效'
    }

    res.status(200).json({
      success: true,
      message,
      verified,
    })
  } catch (err) {
    console.error('Error verifying task:', err)
    res.status(500).json({
      success: false,
      error: 'Failed to verify task',
    })
  }
})

export default router