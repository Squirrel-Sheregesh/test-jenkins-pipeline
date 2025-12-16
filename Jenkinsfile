pipeline {
    agent any
    environment {
        IMAGE_NAME = "jenkins-test-${BUILD_NUMBER}"
    }
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/YOUR_USERNAME/test-jenkins-pipeline.git'
            }
        }
        stage('Build') {
            steps {
                sh 'npm ci'
                sh 'docker build -t ${IMAGE_NAME} .'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm ${IMAGE_NAME} npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker run -d -p 3001:3000 --name test-app-${BUILD_NUMBER} ${IMAGE_NAME}'
                sh 'sleep 5'
                sh 'curl http://localhost:3001/'
            }
            post {
                always {
                    sh 'docker stop test-app-${BUILD_NUMBER} || true'
                    sh 'docker rm test-app-${BUILD_NUMBER} || true'
                }
            }
        }
    }
    post {
        always {
            sh 'docker rmi ${IMAGE_NAME} || true'
        }
    }
}
