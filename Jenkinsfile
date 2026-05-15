pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                git branch: 'main', url: 'https://github.com/ayushjainn42/taskmanager-api.git'
                sh 'docker build -t taskmanager-api:latest .'
                echo 'Build complete!'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm taskmanager-api:latest npx jest --forceExit'
            }
        }
        stage('Code Quality') {
            steps {
                sh 'docker run --rm taskmanager-api:latest npx eslint src/ --ext .js || true'
            }
        }
        stage('Security') {
            steps {
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --exit-code 0 --severity HIGH,CRITICAL taskmanager-api:latest'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker stop taskmanager-staging || true'
                sh 'docker rm taskmanager-staging || true'
                sh 'docker run -d --name taskmanager-staging -p 3001:3000 taskmanager-api:latest'
                sh 'sleep 5'
                sh 'docker exec taskmanager-staging wget -qO- http://localhost:3000/health'
                echo 'Staging deployment successful!'
            }
        }
        stage('Release') {
            steps {
                sh 'docker stop taskmanager-prod || true'
                sh 'docker rm taskmanager-prod || true'
                sh 'docker run -d --name taskmanager-prod -p 3002:3000 taskmanager-api:latest'
                sh 'sleep 5'
                sh 'docker exec taskmanager-prod wget -qO- http://localhost:3000/health'
                echo 'Production release successful!'
            }
        }
        stage('Monitoring') {
            steps {
                sh 'docker exec taskmanager-prod wget -qO- http://localhost:3000/he
cat ~/taskmanager-api/Jenkinsfile | pbcopy
cat ~/taskmanager-api/Jenkinsfile | pbcopy
cat > ~/taskmanager-api/Jenkinsfile << 'EOF'
pipeline {
    agent any
    stages {
        stage('Build') {
            steps {
                git branch: 'main', url: 'https://github.com/ayushjainn42/taskmanager-api.git'
                sh 'docker build -t taskmanager-api:latest .'
                echo 'Build complete!'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm taskmanager-api:latest npx jest --forceExit'
            }
        }
        stage('Code Quality') {
            steps {
                sh 'docker run --rm taskmanager-api:latest npx eslint src/ --ext .js || true'
            }
        }
        stage('Security') {
            steps {
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy:latest image --exit-code 0 --severity HIGH,CRITICAL taskmanager-api:latest'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker stop taskmanager-staging || true'
                sh 'docker rm taskmanager-staging || true'
                sh 'docker run -d --name taskmanager-staging -p 3001:3000 taskmanager-api:latest'
                sh 'sleep 5'
                sh 'docker exec taskmanager-staging wget -qO- http://localhost:3000/health'
                echo 'Staging deployment successful!'
            }
        }
        stage('Release') {
            steps {
                sh 'docker stop taskmanager-prod || true'
                sh 'docker rm taskmanager-prod || true'
                sh 'docker run -d --name taskmanager-prod -p 3002:3000 taskmanager-api:latest'
                sh 'sleep 5'
                sh 'docker exec taskmanager-prod wget -qO- http://localhost:3000/health'
                echo 'Production release successful!'
            }
        }
        stage('Monitoring') {
            steps {
                sh 'docker exec taskmanager-prod wget -qO- http://localhost:3000/health'
                sh 'docker logs --tail=20 taskmanager-prod'
                echo 'Monitoring complete!'
            }
        }
    }
    post {
        success {
            echo 'Pipeline succeeded!'
        }
        failure {
            echo 'Pipeline failed!'
            sh 'docker stop taskmanager-staging || true'
            sh 'docker stop taskmanager-prod || true'
        }
    }
}
