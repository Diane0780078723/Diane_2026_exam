pipeline {
    agent any

    environment {
        IMAGE = 'mbabazidiane/bmi-calculator'
        TAG   = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }

        stage('Build') {
            steps { sh 'npm install' }
        }

        stage('Test') {
            steps { sh 'npm test' }
        }

        stage('Security Scan') {
            steps { sh 'npm audit --audit-level=critical || true' }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                 usernameVariable: 'DH_USER',
                                 passwordVariable: 'DH_PASS')]) {
                    sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
                    sh 'docker push $IMAGE:$TAG'
                    sh 'docker push $IMAGE:latest'
                }
            }
        }
    }

    post {
        always { sh 'docker logout || true' }
        success { echo 'Pipeline completed successfully' }
        failure { echo 'Pipeline failed' }
    }
}
