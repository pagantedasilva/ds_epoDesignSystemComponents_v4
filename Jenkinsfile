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

                npm unpublish --force @epo/design_system_library
                npm unpublish --force @epo/design_system_art_files
                npm unpublish --force @epo/design_system_material_icon_font
                npm unpublish --force @epo/design_system_open_sans
                npm unpublish --force @epo/design_system_sketch_libraries
                npm unpublish --force @epo/design_system_source_sans_pro

                cd resources/design_system_library
                npm publish design_system_library/

                cd ../..
                cd resources/ds_art_files
                npm publish design_system_art_files/

                cd ../..
                cd resources/material_icon_font
                npm publish design_system_material_icon_font/
                
                cd ../..
                cd resources/open_sans
                npm publish design_system_open_sans/
                
                cd ../..
                cd resources/sketch_libraries
                npm publish design_system_sketch_libraries/
                
                cd ../..
                cd resources/source_sans_pro
                npm publish design_system_source_sans_pro/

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