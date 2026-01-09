bash
# 1. 进入项目目录
cd /path/to/your/project

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 提交更改
git commit -m "初始提交：个人网页项目"

# 5. 添加远程仓库
git remote add origin https://github.com/maybefantasy/maybefantasy.github.io.git

# 6. 推送到 GitHub
git branch -M main
git push -u origin main