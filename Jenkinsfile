pipeline {
    agent any
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build') {
            steps {
                sh 'docker build -t notes-app .'
            }
        }
        
        stage('Deploy') {
            steps {
                sh 'docker-compose down || true'
                sh 'docker-compose up -d'
            }
        }
        
        stage('Test') {
            steps {
                sleep 5
                sh 'curl -f http://localhost:3000/health'
            }
        }
    }
    
    post {
        failure {
            sh 'docker-compose down || true'
        }
    }
}