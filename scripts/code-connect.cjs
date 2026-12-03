const {createRequire}=require('node:module');
const requireCC=createRequire(require.resolve('@figma/code-connect'));
const {Command}=requireCC('commander');
const {addCodeConnectCommandsToProgram}=require('@figma/code-connect/cli-commands-template');
const program=new Command();addCodeConnectCommandsToProgram(program);program.parseAsync(process.argv);
