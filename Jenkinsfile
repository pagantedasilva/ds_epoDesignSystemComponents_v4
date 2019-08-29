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

                npm unpublish --force @epo/epo-checkbox
                npm unpublish --force @epo/epo-core
                npm unpublish --force @epo/epo-date-picker
                npm unpublish --force @epo/epo-dialog
                npm unpublish --force @epo/epo-dropdown
                npm unpublish --force @epo/epo-list-box
                npm unpublish --force @epo/epo-progress-bar
                npm unpublish --force @epo/epo-table
                npm unpublish --force @epo/epo-upload
                
                cd epo-checkbox 
                npm i --no-save polymer-cli     
                npm run build 
                npm publish build/@epo/epo-checkbox

                cd ..
                cd epo-core
                npm i --no-save polymer-cli     
                npm run build 
                npm publish build/@epo/epo-core

                cd ..
                cd epo-date-picker 
                npm i --no-save polymer-cli
                npm run build 
                npm publish build/@epo/epo-date-picker

                cd ..
                cd epo-dialog
                npm i --no-save polymer-cli 
                npm run build 
                npm publish build/@epo/epo-dialog

                cd ..
                cd epo-dropdown
                npm i --no-save polymer-cli
                npm run build 
                npm publish build/@epo/epo-dropdown

                cd ..
                cd epo-list-box
                npm i --no-save polymer-cli
                npm run build 
                npm publish build/@epo/epo-list-box

                cd ..
                cd epo-progress-bar
                npm i --no-save polymer-cli
                npm run build
                npm publish build/@epo/epo-progress-bar

                cd ..
                cd epo-table 
                npm i --no-save polymer-cli
                npm run build 
                npm publish build/@epo/epo-table

                cd ..
                cd epo-upload 
                npm i --no-save polymer-cli
                npm run build 
                npm publish build/@epo/epo-upload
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
            archiveArtifacts 'epo-checkbox/built/**/*'
        }
        failure {
            mail bcc: '', body: "Project: ${env.JOB_NAME} <br>Build Number: ${env.BUILD_NUMBER} <br> URL of build: ${env.BUILD_URL}", cc: '', charset: 'UTF-8', from: '', mimeType: 'text/html', replyTo: '', subject: "BUILD FAILED -> ${env.JOB_NAME}", to: "diego.grande.alagon@everis.com";
        }
    }
}