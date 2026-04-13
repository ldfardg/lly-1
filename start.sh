#!/bin/bash

# 数据分析实训平台启动脚本

echo "=== 数据分析实训平台启动脚本 ==="
echo ""

# 检查Python是否安装
if ! command -v python3 &> /dev/null; then
    echo "错误: Python 3 未安装，请先安装Python 3.10或更高版本"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "错误: npm 未安装，请先安装Node.js和npm"
    exit 1
fi

echo "1. 检查依赖..."

# 安装前端和后端依赖
if [ ! -d "node_modules" ]; then
    echo "正在安装前端和后端依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "错误: 依赖安装失败"
        exit 1
    fi
else
    echo "前端和后端依赖已安装"
fi

# 安装Python依赖
echo "正在安装Python依赖..."
pip install numpy pandas matplotlib seaborn
if [ $? -ne 0 ]; then
    echo "错误: Python依赖安装失败"
    exit 1
fi

echo ""
echo "2. 启动开发服务器..."
echo "前端将在 http://localhost:5173/ 运行"
echo "后端将在 port 3001 运行"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

# 启动开发服务器
npm run dev
