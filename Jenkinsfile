pipeline {
    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    agent {
        docker {
            image 'containerhub.internal.epo.org:6666/agent-with-chrome:1.0.16'

        }
    }
    stages {
        stage('build') {
            steps {
                sh '''export npm_config_loglevel=notice

                npm unpublish --force @epo/epo-context-menu
                npm unpublish --force @epo/epo-item
                npm unpublish --force @epo/epo-overlay
                npm unpublish --force @epo/epo-radio-button
                npm unpublish --force @epo/epo-table
                npm unpublish --force @epo/epo-tabs
                npm unpublish --force @epo/epo-text-field


                npm i -g polymer-cli     

                cd epo-context-menu 
                npm run build 
                npm publish build/@epo/epo-context-menu

                cd ..
                cd epo-item 
                npm run build 
                npm publish build/@epo/epo-item

                cd ..
                cd epo-overlay 
                npm run build 
                npm publish build/@epo/epo-overlay

                cd ..
                cd epo-radio-button 
                npm run build 
                npm publish build/@epo/epo-radio-button

                cd ..
                cd epo-table 
                npm run build 
                npm publish build/@epo/epo-table

                cd ..
                cd epo-tabs 
                npm run build 
                npm publish build/@epo/epo-tabs

                cd ..
                cd epo-text-field
                npm run build 
                npm publish build/@epo/epo-text-field
                '''
            }
        }
        stage('deploy') {
            when {
                allOf {
                    environment ignoreCase: true, name: 'JOB_NAME', value: 'edrex/release-build-edrex-ui'
                }
            }
            steps {
              
                script {
                    
                    if (currentBuild.result == null || currentBuild.result == 'SUCCESS') {
                        sh 'echo "deploying..."'

                        sh 'git branch'


                        sh 'npm version patch --no-git-tag-version'
                        sh 'git add package.json package-lock.json'
  
                        sh 'git commit -m "Jenkins release build bump version"'   
                        sh "git push -u origin HEAD" 

                        sh '''VERSION=$(node -pe "require('./package.json').version")
                        mvn versions:set -DnewVersion=$VERSION
                        mvn deploy
                         '''

                        sh 'git commit -m "Jenkins release build tag"'   
                        sh "git push" 
                        sh '''VERSION=$(node -pe "require('./package.json').version")
                        git tag v$VERSION
                        git push origin v$VERSION
                         '''   

                    } else {
                        error "Release is not possible. as build is not successful"
                    }
                }

            }
        }
    }
    post {
        success {
            archiveArtifacts 'epo-styles/built/**/*'
            archiveArtifacts 'epo-button/built/**/*'
            archiveArtifacts 'epo-textfield/built/**/*'
            archiveArtifacts 'epo-checkbox/built/**/*'
        }
        failure {
            mail bcc: '', body: "Project: ${env.JOB_NAME} <br>Build Number: ${env.BUILD_NUMBER} <br> URL of build: ${env.BUILD_URL}", cc: '', charset: 'UTF-8', from: '', mimeType: 'text/html', replyTo: '', subject: "BUILD FAILED -> ${env.JOB_NAME}", to: "diego.grande.alagon@everis.com";
        }
    }
}