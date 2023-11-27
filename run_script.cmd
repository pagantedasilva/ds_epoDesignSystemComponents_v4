echo off

set arg1=%1
echo input arg:  %arg1%

echo command for list of commands: run_script.cmd
echo command structure: run_script.cmd command
echo ########
echo list of commands:
echo install
echo start
echo lib-react-ui:build-prod
echo lib-react-ui:storybook
echo lib-react-ui:test
echo lib-react-ui:test:single
echo lib-react-ui:test:snapshot
echo lib-react-ui:test:report
echo lib-react-ui:test:watch
echo lib-react-ui:lint
echo lib-react-ui:build-storybook

IF [%arg1%]==[] (
    goto end
)

IF %arg1%==install (

    echo [RUNNER - INFO] running: npm run install-all
    call npm run install-all
    echo [RUNNER - INFO] done: npm run install-all

) ELSE (
    IF %arg1%==start (

        echo [RUNNER - INFO] setting folder to delete
        set "folder_to_delete=C:\Users\rteixeia\Documents\DS\epo-designsystem-components\packages\lib-epods-react-components\node_modules\.cache"
        echo [RUNNER - INFO] set: %folder_to_delete%

        echo [RUNNER - INFO] running: npm run lib-react-ui:build-prod
        call npm run lib-react-ui:build-prod
        echo [RUNNER - INFO] done: npm run lib-react-ui:build-prod

        echo [RUNNER - INFO] removing .cache folder: %folder_to_delete%
        rmdir /s /q %folder_to_delete%
        echo [RUNNER - INFO] done: removing .cache folder: %folder_to_delete%

        echo [RUNNER - INFO] running: npm run lib-react-ui:storybook
        call npm run lib-react-ui:storybook
        echo [RUNNER - INFO] done: deployed storybook

    ) ELSE (

        @echo [RUNNER - INFO] running: npm run %arg1%
        call npm run %arg1%
        @echo [RUNNER - INFO] running: OK

    )

)


:end
