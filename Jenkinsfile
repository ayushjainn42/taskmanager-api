pipeline {
    agent any

    environment {
        IMAGE_NAME = 'taskmanager-api'
        IMAGE_TAG = "v${BUILD_NUMBER}"
        CONTAINER_NAME = 'taskmanager-staging'
        PROD_CONTAINER = 'taskmanager-prod'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
                sh 'docker tag ${IMAGE_NAME}:${IMAGE_TAG} ${IMAGE_NAME}:latest'
                echo "Built image: ${IMAGE_NAME}:${IMAGE_TAG}"
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                sh 'docker run --rm ${IMAGE_NAME}:${IMAGE_TAG} sh -c "npm install --include=dev && npx jest --forceExit --coverage"'
            }
        }

        stage('Code Quality') {
            steps {
                echo 'Running code quality checks...'
                sh '''
                    docker run --rm \
                        -v $(pwd):/app \
                        -w /app \
                        node:18-alpine sh -c "
                            npm install &&
                            npx eslint src/ --ext .js --format stylish || true
                        "
                '''
            }
        }

        stage('Security') {
            steps {
                echo 'Running security scan with Trivy...'
                sh '''
                    docker run --rm \
                        -v /var/run/docker.sock:/var/run/docker.sock \
                        aquasec/trivy:latest image \
                        --exit-code 0 \
                        --severity LOW,MEDIUM,HIGH,CRITICAL \
                        --format table \
                        ${IMAGE_NAME}:${IMAGE_TAG}
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying to staging environment...'
                sh 'docker stop ${CONTAINER_NAME} || true'
                sh 'docker rm ${CONTAINER_NAME} || true'
                sh '''
                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        -p 3001:3000 \
                        ${IMAGE_NAME}:${IMAGE_TAG}
                '''
                echo 'Waiting for app to start...'
                sh 'sleep 5'
                sh 'docker exec ${CONTAINER_NAME} wget -qO- http://localhost:3000/health'
                echo 'Staging deployment successful!'
            }
        }

        stage('Release') {
            steps {
                echo 'Releasing to production...'
                sh 'docker stop ${PROD_CONTAINER} || true'
                sh 'docker rm ${PROD_CONTAINER} || true'
                sh '''
                    docker run -d \
                        --name ${PROD_CONTAINER} \
                        -p 3002:3000 \
                        ${IMAGE_NAME}:${IMAGE_TAG}
                '''
                sh 'sleep 5'
                sh 'docker exec ${PROD_CONTAINER} wget -qO- http://localhost:3000/health'
                echo "Production release ${IMAGE_TAG} successful!"
            }
        }

        stage('Monitoring') {
            steps {
                echo 'Checking application health and metrics...'
                sh 'docker exec ${PROD_CONTAINER} wget -qO- http://localhost:3000/health'
                sh 'docker stats --no-stream ${PROD_CONTAINER}'
                sh 'docker logs --tail=20 ${PROD_CONTAINER}'
                echo 'Monitoring check complete!'
            }
        }

    }

    post {
        success {
            echo "Pipeline succeeded! App running at http://localhost:3002"
        }
        failure {
            echo 'Pipeline failed!'
            sh 'docker stop ${CONTAINER_NAME} || true'
            sh 'docker stop ${PROD_CONTAINER} || true'
        }
    }
}