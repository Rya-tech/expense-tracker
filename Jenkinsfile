pipeline {
    agent any

    stages {

        stage('Clone') {
            steps {
                git 'https://github.com/Rya-tech/expense-tracker.git'
            }
        }

        stage('Install Backend') {
            steps {
                dir('backend') {
                    bat 'npm install'
                }
            }
        }

        stage('Dependency Check') {
            steps {
                dir('backend') {
                    bat 'npm audit || exit 0'
                }
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker build -t expense-backend:v1 backend'
            }
        }

        stage('Push Image') {
            steps {
                bat 'docker push yourdockerhub/expense-backend:v1'
            }
        }
    }
}